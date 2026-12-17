import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST, _resetPilotRateLimitForTests } from "@/app/api/pilot/route";

const VALID_PAYLOAD = {
  fullName: "Rohan Verma",
  workEmail: "rohan@acme-ai.in",
  companyOrProject: "Acme AI Labs",
  role: "Founder / CTO",
  workloadType: "Coding / Autonomous AI Agents",
  workloadDescription:
    "Isolated Python coding agents executing generated test suites for 15 minute sessions.",
  expectedConcurrency: "1 – 15 concurrent sandboxes (Pay-As-You-Go)",
  estimatedMonthlyBudgetInr: "₹2,000 – ₹10,000 / month",
  regionPreference: "DEL-NCR-01",
  phoneNumber: "+91 9876543210",
  interestedInLaunchCredits: true,
  privacyConsent: true,
  marketingCreditConsent: false,
  websiteHp: "",
};

function makeRequest(body: unknown, ip = "203.0.113.10") {
  return new Request("http://localhost:3000/api/pilot", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/pilot", () => {
  beforeEach(() => {
    _resetPilotRateLimitForTests();
    delete process.env.PILOT_FORM_ENDPOINT;
    delete process.env.PILOT_FORM_AUTH_TOKEN;
    vi.restoreAllMocks();
  });

  it("returns 503 instead of fake success when PILOT_FORM_ENDPOINT is unset", async () => {
    const res = await POST(makeRequest(VALID_PAYLOAD));
    const json = await res.json();

    expect(res.status).toBe(503);
    expect(json.ok).toBe(false);
    expect(json.code).toBe("ENDPOINT_NOT_CONFIGURED");
  });

  it("returns 422 with field errors on invalid submission", async () => {
    const res = await POST(
      makeRequest({
        ...VALID_PAYLOAD,
        workEmail: "invalid-email",
        privacyConsent: false,
      })
    );
    const json = await res.json();

    expect(res.status).toBe(422);
    expect(json.ok).toBe(false);
    expect(json.errors.workEmail).toBeTruthy();
    expect(json.errors.privacyConsent).toBeTruthy();
  });

  it("rejects honeypot spam with 400", async () => {
    const res = await POST(
      makeRequest({
        ...VALID_PAYLOAD,
        websiteHp: "http://spam.example",
      })
    );
    const json = await res.json();

    expect(res.status).toBe(400);
    expect(json.code).toBe("SPAM_DETECTED");
  });

  it("forwards valid payload and returns 200 when PILOT_FORM_ENDPOINT succeeds", async () => {
    process.env.PILOT_FORM_ENDPOINT = "https://intake.example.internal/hook";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ received: true }), { status: 200 }));

    const res = await POST(makeRequest(VALID_PAYLOAD));
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it("enforces rate limiting after 5 requests from the same IP", async () => {
    for (let i = 0; i < 5; i += 1) {
      await POST(makeRequest(VALID_PAYLOAD, "198.51.100.42"));
    }
    const res = await POST(makeRequest(VALID_PAYLOAD, "198.51.100.42"));
    const json = await res.json();

    expect(res.status).toBe(429);
    expect(json.code).toBe("RATE_LIMITED");
  });
});
