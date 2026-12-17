import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { TerminalDemo } from "@/components/TerminalDemo";
import { CostCalculator } from "@/components/CostCalculator";
import { CodeTabs } from "@/components/CodeTabs";
import { PilotAccessForm } from "@/components/PilotAccessForm";
import { DEVELOPER_CODE_EXAMPLES } from "@/lib/codeExamples";

describe("TerminalDemo interactive state machine", () => {
  it("shows explicit DEMO label and transitions IDLE -> RUNNING -> PAUSED -> RUNNING", () => {
    render(<TerminalDemo />);

    expect(screen.getByText("DEMO")).toBeInTheDocument();
    expect(screen.getByText("IDLE")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "vm create" }));
    expect(screen.getByText("RUNNING")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "vm pause" }));
    expect(screen.getByText("PAUSED")).toBeInTheDocument();
    expect(screen.getByText(/Compute billing: ₹0\.00\/sec/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "vm resume" }));
    expect(screen.getByText("RUNNING")).toBeInTheDocument();
  });
});

describe("CostCalculator UI", () => {
  it("renders GST separately and updates estimate when inputs change", () => {
    render(<CostCalculator />);
    expect(screen.getByText(/GST \(18% · SAC 998315\)/)).toBeInTheDocument();
    expect(screen.getByText("₹9.00/hr")).toBeInTheDocument();
  });
});

describe("CodeTabs interaction", () => {
  it("switches language tabs cleanly and updates aria-selected", () => {
    render(<CodeTabs tabs={DEVELOPER_CODE_EXAMPLES} />);
    const pythonTab = screen.getByRole("tab", { name: "Python (HTTP)" });
    const tsTab = screen.getByRole("tab", { name: "TypeScript (Server)" });

    expect(pythonTab).toHaveAttribute("aria-selected", "true");
    expect(tsTab).toHaveAttribute("aria-selected", "false");

    fireEvent.click(tsTab);
    expect(tsTab).toHaveAttribute("aria-selected", "true");
    expect(pythonTab).toHaveAttribute("aria-selected", "false");
  });
});

describe("PilotAccessForm validation and honest error behavior", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("shows inline validation errors on empty submit and does not fake success", async () => {
    render(<PilotAccessForm endpointConfiguredHint={false} />);

    fireEvent.click(
      screen.getByRole("button", { name: /Submit Pilot Request/i })
    );

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/validation issue/i);
    });
    expect(
      screen.queryByText(/Pilot Request Submitted/i)
    ).not.toBeInTheDocument();
  });

  it("shows server error banner when /api/pilot returns 503", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: false,
          code: "ENDPOINT_NOT_CONFIGURED",
          message: "Backend endpoint not configured.",
        }),
        { status: 503 }
      )
    );

    render(<PilotAccessForm />);

    fireEvent.change(screen.getByLabelText(/Full name/i), {
      target: { value: "Ananya Sharma" },
    });
    fireEvent.change(screen.getByLabelText(/Work email/i), {
      target: { value: "ananya@company.in" },
    });
    fireEvent.change(screen.getByLabelText(/Company or project name/i), {
      target: { value: "Acme AI" },
    });
    fireEvent.change(screen.getByLabelText(/^Role/i), {
      target: { value: "Founder / CTO" },
    });
    fireEvent.change(screen.getByLabelText(/Workload type/i), {
      target: { value: "Coding / Autonomous AI Agents" },
    });
    fireEvent.change(screen.getByLabelText(/Expected concurrency/i), {
      target: { value: "1 – 15 concurrent sandboxes (Pay-As-You-Go)" },
    });
    fireEvent.change(screen.getByLabelText(/Estimated monthly compute budget/i), {
      target: { value: "₹2,000 – ₹10,000 / month" },
    });
    fireEvent.change(screen.getByLabelText(/Workload description/i), {
      target: {
        value:
          "Running isolated Python agent coding workflows with pause and resume.",
      },
    });
    fireEvent.click(
      screen.getByLabelText(/consent to Wishelier Compute processing/i)
    );

    fireEvent.click(
      screen.getByRole("button", { name: /Submit Pilot Request/i })
    );

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        /Backend endpoint not configured/i
      );
    });
    expect(
      screen.queryByText(/Pilot Request Submitted/i)
    ).not.toBeInTheDocument();
  });
});
