"use client";

import { useState, useEffect, useId, useRef } from "react";
import { Terminal, Play, Pause, RotateCcw, FastForward } from "lucide-react";
import { siteConfig } from "@/config/site";
import { StatusBadge } from "@/components/StatusBadge";
import { formatInr } from "@/lib/pricing";

type SandboxLifecycleState = "IDLE" | "RUNNING" | "PAUSED" | "DESTROYED";

interface LogEntry {
  id: number;
  kind: "command" | "output" | "error";
  text: string;
}

const SIMULATED_SANDBOX_ID = "sim-fcr-01a8";

const INITIAL_LOGS: LogEntry[] = [
  {
    id: 1,
    kind: "output",
    text: "Wishelier Compute CLI simulation ready. Run a command or click an action below.",
  },
];

export function TerminalDemo() {
  const [sandboxState, setSandboxState] =
    useState<SandboxLifecycleState>("IDLE");
  const [vcpu, setVcpu] = useState<number>(
    siteConfig.pricing.referenceSandbox.vcpu
  );
  const [memoryGiB, setMemoryGiB] = useState<number>(
    siteConfig.pricing.referenceSandbox.memoryGiB
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [timerActive, setTimerActive] = useState<boolean>(true);
  const [commandInput, setCommandInput] = useState<string>("");
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const nextLogId = useRef<number>(2);
  const logViewportRef = useRef<HTMLDivElement | null>(null);
  const inputId = useId();

  useEffect(() => {
    if (sandboxState !== "RUNNING" || !timerActive) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [sandboxState, timerActive]);

  useEffect(() => {
    if (logViewportRef.current) {
      logViewportRef.current.scrollTop = logViewportRef.current.scrollHeight;
    }
  }, [logs]);

  function appendLogs(entries: Array<Omit<LogEntry, "id">>) {
    setLogs((prev) => {
      const additions = entries.map((entry) => {
        const id = nextLogId.current++;
        return { ...entry, id };
      });
      return [...prev.slice(-30), ...additions];
    });
  }

  function handleCreate(customVcpu = vcpu, customMem = memoryGiB) {
    setVcpu(customVcpu);
    setMemoryGiB(customMem);
    setElapsedSeconds(0);
    setTimerActive(true);
    setSandboxState("RUNNING");
    appendLogs([
      {
        kind: "command",
        text: `$ wishelier vm create --vcpu ${customVcpu} --memory ${customMem}GiB`,
      },
      {
        kind: "output",
        text: `Creating sandbox (simulated)...\nRegion: ${siteConfig.regions[0].code}\nvCPU: ${customVcpu}\nMemory: ${customMem} GiB\n\nSandbox created: ${SIMULATED_SANDBOX_ID} (simulated)\nStatus: RUNNING`,
      },
    ]);
  }

  function handleExec(execCmd = "python main.py") {
    if (sandboxState === "IDLE" || sandboxState === "DESTROYED") {
      appendLogs([
        {
          kind: "command",
          text: `$ wishelier vm exec ${SIMULATED_SANDBOX_ID} -- ${execCmd}`,
        },
        {
          kind: "error",
          text: "No active sandbox. Run `wishelier vm create` first.",
        },
      ]);
      return;
    }
    if (sandboxState === "PAUSED") {
      appendLogs([
        {
          kind: "command",
          text: `$ wishelier vm exec ${SIMULATED_SANDBOX_ID} -- ${execCmd}`,
        },
        {
          kind: "error",
          text: "Sandbox is PAUSED. Resume it with `wishelier vm resume` before executing commands.",
        },
      ]);
      return;
    }

    const simulatedStdout =
      execCmd.includes("python")
        ? "Hello from Wishelier Compute.\n[exit 0 | simulated guest execution]"
        : execCmd.includes("uname")
          ? "Linux sim-guest 6.1.102-firecracker x86_64 GNU/Linux (simulated)"
          : `Executed \`${execCmd}\` in ${SIMULATED_SANDBOX_ID} (simulated)\n[exit 0]`;

    setElapsedSeconds((prev) => prev + 2);
    appendLogs([
      {
        kind: "command",
        text: `$ wishelier vm exec ${SIMULATED_SANDBOX_ID} -- ${execCmd}`,
      },
      { kind: "output", text: simulatedStdout },
    ]);
  }

  function handlePause() {
    if (sandboxState !== "RUNNING") {
      appendLogs([
        {
          kind: "command",
          text: `$ wishelier vm pause ${SIMULATED_SANDBOX_ID}`,
        },
        {
          kind: "error",
          text: `Cannot pause when sandbox state is ${sandboxState}.`,
        },
      ]);
      return;
    }
    setSandboxState("PAUSED");
    appendLogs([
      {
        kind: "command",
        text: `$ wishelier vm pause ${SIMULATED_SANDBOX_ID}`,
      },
      {
        kind: "output",
        text: "Sandbox paused (simulated).\nCompute billing: ₹0.00/sec\nNote: Separate snapshot/storage rates apply where applicable.",
      },
    ]);
  }

  function handleResume() {
    if (sandboxState !== "PAUSED") {
      appendLogs([
        {
          kind: "command",
          text: `$ wishelier vm resume ${SIMULATED_SANDBOX_ID}`,
        },
        {
          kind: "error",
          text: `Cannot resume when sandbox state is ${sandboxState}.`,
        },
      ]);
      return;
    }
    setSandboxState("RUNNING");
    setTimerActive(true);
    appendLogs([
      {
        kind: "command",
        text: `$ wishelier vm resume ${SIMULATED_SANDBOX_ID}`,
      },
      {
        kind: "output",
        text: "Restoring sandbox (simulated)...\nStatus: RUNNING",
      },
    ]);
  }

  function handleDestroy() {
    if (sandboxState === "IDLE" || sandboxState === "DESTROYED") {
      appendLogs([
        {
          kind: "command",
          text: `$ wishelier vm destroy ${SIMULATED_SANDBOX_ID}`,
        },
        { kind: "error", text: "No active or paused sandbox to destroy." },
      ]);
      return;
    }
    setSandboxState("DESTROYED");
    appendLogs([
      {
        kind: "command",
        text: `$ wishelier vm destroy ${SIMULATED_SANDBOX_ID}`,
      },
      {
        kind: "output",
        text: `Sandbox ${SIMULATED_SANDBOX_ID} destroyed and ephemeral state released (simulated).\nStatus: DESTROYED`,
      },
    ]);
  }

  function handleReset() {
    setSandboxState("IDLE");
    setVcpu(siteConfig.pricing.referenceSandbox.vcpu);
    setMemoryGiB(siteConfig.pricing.referenceSandbox.memoryGiB);
    setElapsedSeconds(0);
    setTimerActive(true);
    setLogs(INITIAL_LOGS);
  }

  function handleCommandSubmit(e: React.FormEvent) {
    e.preventDefault();
    const raw = commandInput.trim();
    if (!raw) return;
    setCommandInput("");

    const normalized = raw.replace(/^\$\s*/, "");
    if (normalized === "clear") {
      setLogs(INITIAL_LOGS);
      return;
    }
    if (normalized === "help" || normalized === "wishelier help") {
      appendLogs([
        { kind: "command", text: `$ ${normalized}` },
        {
          kind: "output",
          text: "Supported simulation commands:\n  wishelier vm create [--vcpu N] [--memory NGiB]\n  wishelier vm exec <id> -- <cmd>\n  wishelier vm pause <id>\n  wishelier vm resume <id>\n  wishelier vm destroy <id>\n  clear",
        },
      ]);
      return;
    }
    if (normalized.startsWith("wishelier vm create")) {
      const vcpuMatch = normalized.match(/--vcpu\s+(\d+)/);
      const memMatch = normalized.match(/--memory\s+(\d+)(?:GiB)?/i);
      const parsedVcpu = vcpuMatch
        ? Math.min(16, Math.max(1, Number(vcpuMatch[1])))
        : vcpu;
      const parsedMem = memMatch
        ? Math.min(64, Math.max(1, Number(memMatch[1])))
        : memoryGiB;
      handleCreate(parsedVcpu, parsedMem);
      return;
    }
    if (normalized.startsWith("wishelier vm exec")) {
      const parts = normalized.split("--");
      const execCmd = parts[1]?.trim() || "python main.py";
      handleExec(execCmd);
      return;
    }
    if (normalized.startsWith("wishelier vm pause")) {
      handlePause();
      return;
    }
    if (normalized.startsWith("wishelier vm resume")) {
      handleResume();
      return;
    }
    if (normalized.startsWith("wishelier vm destroy")) {
      handleDestroy();
      return;
    }

    appendLogs([
      { kind: "command", text: `$ ${normalized}` },
      {
        kind: "error",
        text: "Unrecognized demo command. Type `help` or use the action buttons above.",
      },
    ]);
  }

  const perSecondRate =
    vcpu * siteConfig.pricing.rates.cpuPerVcpuSecond +
    memoryGiB * siteConfig.pricing.rates.memoryPerGiBSecond;
  const activeBillingRate = sandboxState === "RUNNING" ? perSecondRate : 0;
  const estimatedComputeCost = elapsedSeconds * perSecondRate;
  const vcpuSeconds = elapsedSeconds * vcpu;
  const gibSeconds = elapsedSeconds * memoryGiB;

  return (
    <div
      className="overflow-hidden rounded border border-[#27272A] bg-[#111114]"
      aria-label="Interactive terminal simulation"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] bg-[#18181B] px-3 py-2.5">
        <div className="flex items-center gap-2">
          <Terminal aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
          <span className="font-mono text-xs font-medium text-[#FAFAFA]">
            wishelier-cli — sandbox lifecycle
          </span>
          <StatusBadge status="demo" label="DEMO" />
        </div>
        <span className="font-mono text-[11px] text-[#A1A1AA]">
          Interactive simulation · Not a live cloud console
        </span>
      </div>

      {/* Action Strip */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[#27272A] bg-[#09090B]/70 px-3 py-2">
        <button
          type="button"
          onClick={() => handleCreate(2, 4)}
          className="rounded border border-[#27272A] bg-[#18181B] px-2.5 py-1 font-mono text-xs text-[#FAFAFA] transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#F59E0B]"
        >
          vm create
        </button>
        <button
          type="button"
          onClick={() => handleExec("python main.py")}
          className="rounded border border-[#27272A] bg-[#18181B] px-2.5 py-1 font-mono text-xs text-[#FAFAFA] transition-colors duration-150 hover:border-[#52525B]"
        >
          vm exec
        </button>
        <button
          type="button"
          onClick={handlePause}
          className="rounded border border-[#27272A] bg-[#18181B] px-2.5 py-1 font-mono text-xs text-[#FAFAFA] transition-colors duration-150 hover:border-[#52525B]"
        >
          vm pause
        </button>
        <button
          type="button"
          onClick={handleResume}
          className="rounded border border-[#27272A] bg-[#18181B] px-2.5 py-1 font-mono text-xs text-[#FAFAFA] transition-colors duration-150 hover:border-[#52525B]"
        >
          vm resume
        </button>
        <button
          type="button"
          onClick={handleDestroy}
          className="rounded border border-[#27272A] bg-[#18181B] px-2.5 py-1 font-mono text-xs text-[#A1A1AA] transition-colors duration-150 hover:border-[#EF4444]/60 hover:text-[#EF4444]"
        >
          vm destroy
        </button>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset terminal simulation"
          className="ml-auto inline-flex items-center gap-1 rounded border border-[#27272A] bg-[#111114] px-2 py-1 font-mono text-[11px] text-[#A1A1AA] transition-colors duration-150 hover:border-[#52525B] hover:text-[#FAFAFA]"
        >
          <RotateCcw aria-hidden="true" className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Terminal Output */}
      <div
        ref={logViewportRef}
        className="h-60 overflow-y-auto overflow-x-auto bg-[#09090B] p-4 font-mono text-xs leading-relaxed"
        aria-live="polite"
      >
        {logs.map((entry) => (
          <pre
            key={entry.id}
            className={`mb-2.5 whitespace-pre-wrap break-words ${
              entry.kind === "command"
                ? "font-medium text-[#F59E0B]"
                : entry.kind === "error"
                  ? "text-[#EF4444]"
                  : "text-[#FAFAFA]/90"
            }`}
          >
            {entry.text}
          </pre>
        ))}
      </div>

      {/* Command Input */}
      <form
        onSubmit={handleCommandSubmit}
        className="flex items-center gap-2 border-t border-[#27272A] bg-[#111114] px-3 py-2"
      >
        <label htmlFor={inputId} className="sr-only">
          Simulated CLI command input
        </label>
        <span aria-hidden="true" className="font-mono text-xs text-[#F59E0B]">
          $
        </span>
        <input
          id={inputId}
          type="text"
          value={commandInput}
          onChange={(e) => setCommandInput(e.target.value)}
          placeholder="wishelier vm create --vcpu 2 --memory 4GiB (or 'help')"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent font-mono text-xs text-[#FAFAFA] placeholder:text-[#A1A1AA]/60 focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded border border-[#27272A] bg-[#18181B] px-2.5 py-1 font-mono text-xs text-[#FAFAFA] transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#F59E0B]"
        >
          Run
        </button>
      </form>

      {/* Simulated State Telemetry Panel */}
      <div className="border-t border-[#27272A] bg-[#18181B] p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
              Simulated Sandbox State
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 font-mono text-[11px] ${
                sandboxState === "RUNNING"
                  ? "border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]"
                  : sandboxState === "PAUSED"
                    ? "border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]"
                    : "border-[#27272A] bg-[#111114] text-[#A1A1AA]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  sandboxState === "RUNNING"
                    ? "bg-[#22C55E]"
                    : sandboxState === "PAUSED"
                      ? "bg-[#F59E0B]"
                      : "bg-[#71717A]"
                }`}
              />
              {sandboxState}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {sandboxState === "RUNNING" ? (
              <>
                <button
                  type="button"
                  onClick={() => setTimerActive((v) => !v)}
                  className="inline-flex items-center gap-1 rounded border border-[#27272A] bg-[#111114] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA] hover:text-[#FAFAFA]"
                >
                  {timerActive ? (
                    <>
                      <Pause aria-hidden="true" className="h-3 w-3" />
                      <span>Pause clock</span>
                    </>
                  ) : (
                    <>
                      <Play aria-hidden="true" className="h-3 w-3" />
                      <span>Resume clock</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setElapsedSeconds((s) => s + 600)}
                  className="inline-flex items-center gap-1 rounded border border-[#27272A] bg-[#111114] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA] hover:text-[#FAFAFA]"
                >
                  <FastForward aria-hidden="true" className="h-3 w-3" />
                  <span>+10m sim</span>
                </button>
              </>
            ) : null}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-4">
          <div className="rounded border border-[#27272A] bg-[#111114] p-2">
            <dt className="text-[10px] uppercase text-[#A1A1AA]">
              Sandbox ID (Sim)
            </dt>
            <dd className="mt-0.5 truncate text-[#FAFAFA]">
              {sandboxState === "IDLE" ? "—" : SIMULATED_SANDBOX_ID}
            </dd>
          </div>
          <div className="rounded border border-[#27272A] bg-[#111114] p-2">
            <dt className="text-[10px] uppercase text-[#A1A1AA]">
              Region / Spec
            </dt>
            <dd className="mt-0.5 text-[#FAFAFA]">
              {siteConfig.regions[0].code} · {vcpu}vCPU / {memoryGiB}GiB
            </dd>
          </div>
          <div className="rounded border border-[#27272A] bg-[#111114] p-2">
            <dt className="text-[10px] uppercase text-[#A1A1AA]">
              Est. Usage (Sim)
            </dt>
            <dd className="mt-0.5 text-[#FAFAFA]">
              {elapsedSeconds}s ({vcpuSeconds} vCPU-s · {gibSeconds} GiB-s)
            </dd>
          </div>
          <div className="rounded border border-[#27272A] bg-[#111114] p-2">
            <dt className="text-[10px] uppercase text-[#A1A1AA]">
              Est. Compute Cost
            </dt>
            <dd className="mt-0.5 text-[#F59E0B]">
              {formatInr(estimatedComputeCost, 4)}{" "}
              <span className="text-[10px] text-[#A1A1AA]">
                ({formatInr(activeBillingRate, 4)}/s)
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
