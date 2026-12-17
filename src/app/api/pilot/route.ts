import { NextResponse, connection } from "next/server";
import { siteConfig } from "@/config/site";
import {
  sanitizePilotPayload,
  validatePilotPayload,
  type PilotAccessPayload,
} from "@/lib/validation";

export async function GET() {
  await connection();
  return NextResponse.json({
    endpointConfigured: Boolean(process.env.PILOT_FORM_ENDPOINT?.trim()),
  });
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const requestLog = new Map<string, number[]>();

export function _resetPilotRateLimitForTests(): void {
  requestLog.clear();
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(clientKey: string, now: number): boolean {
  const timestamps = (requestLog.get(clientKey) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(clientKey, timestamps);
  return false;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "Malformed JSON request payload.",
      },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object") {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_PAYLOAD",
        message: "Expected a JSON object.",
      },
      { status: 400 }
    );
  }

  const candidate = rawBody as Partial<PilotAccessPayload>;

  // Honeypot spam filter
  if (typeof candidate.websiteHp === "string" && candidate.websiteHp.trim().length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "SPAM_DETECTED",
        message: "Automated submission rejected.",
      },
      { status: 400 }
    );
  }

  // Server-side rate limiting
  const clientKey = getClientIp(request);
  if (isRateLimited(clientKey, Date.now())) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message:
          "Too many pilot requests from this address. Please wait before trying again or email founder@wishelier.in.",
      },
      { status: 429 }
    );
  }

  // Server-side validation
  const validationErrors = validatePilotPayload(candidate);
  if (Object.keys(validationErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please correct the invalid or missing fields.",
        errors: validationErrors,
      },
      { status: 422 }
    );
  }

  const sanitized = sanitizePilotPayload(candidate as PilotAccessPayload);
  const endpoint = process.env.PILOT_FORM_ENDPOINT?.trim();

  if (!endpoint) {
    return NextResponse.json(
      {
        ok: false,
        code: "ENDPOINT_NOT_CONFIGURED",
        message: `Pilot submission backend (${siteConfig.integrations.pilotEndpointEnvVar}) is not configured in this environment. Please email ${siteConfig.brand.email} directly with your workload requirements.`,
      },
      { status: 503 }
    );
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const authToken = process.env.PILOT_FORM_AUTH_TOKEN?.trim();
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  try {
    const upstreamResponse = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        ...sanitized,
        source: "wishelier.in/pilot-form",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          code: "UPSTREAM_ERROR",
          message: `Pilot intake service returned HTTP ${upstreamResponse.status}. Please email ${siteConfig.brand.email} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Pilot access request forwarded to Wishelier Compute engineering intake.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "UPSTREAM_UNREACHABLE",
        message: `Unable to reach the configured pilot intake service. Please email ${siteConfig.brand.email} directly.`,
      },
      { status: 502 }
    );
  }
}
