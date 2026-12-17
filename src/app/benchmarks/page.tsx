import Link from "next/link";
import { Gauge, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { StatusBadge } from "@/components/StatusBadge";
import { PilotTriggerButton } from "@/components/PilotTriggerButton";

export const metadata = buildPageMetadata({
  title: "Benchmarks & Reproducibility Protocol",
  description:
    "Wishelier Compute benchmark evaluation protocol. No fabricated latencies or unsubstantiated competitor savings claims; DEL-NCR-01 verified runs pending publication.",
  path: "/benchmarks",
});

const PLANNED_SUITES = [
  {
    name: "Cold Boot Latency (p50 / p95 / p99)",
    target: "Time from API create request to guest PID 1 readiness",
    methodology:
      "Measured across 1,000 sequential and concurrent invocations on DEL-NCR-01 bare-metal KVM hosts with published kernel and rootfs size.",
  },
  {
    name: "Snapshot Save & Restore Latency",
    target: "Pause memory serialization and microVM restore to RUNNING",
    methodology:
      "Tested with 2 vCPU / 4 GiB reference sandboxes at varying dirty-memory working sets.",
  },
  {
    name: "In-Region API-to-Exec Round Trip",
    target: "Control-plane dispatch from Mumbai / Bengaluru / Delhi NCR clients",
    methodology:
      "Measured with reproducible open-source harness scripts, stating client ASN, TLS termination, and payload size.",
  },
  {
    name: "Host Concurrency Density & Isolation Overhead",
    target: "Tail latency under 50–500 concurrent sandboxes per node",
    methodology:
      "Evaluates CPU steal, memory footprint overhead per Firecracker process, and noisy-neighbor isolation.",
  },
];

export default function BenchmarksPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3 border-b border-[#27272A] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
            Benchmarks & Reproducibility
          </p>
          <StatusBadge
            status="confirmation_required"
            label="Pending Verified Production Runs"
          />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Transparent Benchmarking Protocol
        </h1>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          Wishelier Compute does not publish fabricated millisecond claims,
          synthetic graphs, or unverified competitor percentage comparisons.
          Verified measurements from DEL-NCR-01 hardware will be published here
          only alongside reproducible test parameters and run dates.
        </p>
      </header>

      <section className="rounded border border-[#27272A] bg-[#111114] p-6">
        <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
          <ShieldCheck aria-hidden="true" className="h-4 w-4" />
          <span>Anti-Fabrication Publishing Standard</span>
        </div>
        <div className="mt-3 grid gap-6 md:grid-cols-2 text-xs leading-relaxed text-[#A1A1AA]">
          <p>
            Every published performance number on this site must document exact
            host CPU model, Linux kernel version, Firecracker release, rootfs
            size, concurrency level, sample size, and p50/p95/p99 distribution.
          </p>
          <p>
            Competitor pricing or latency comparisons will only appear if backed
            by dated, publicly verifiable documentation and an exact like-for-like
            workload specification.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Gauge aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
          <h2 className="text-xl font-semibold text-[#FAFAFA]">
            Planned Evaluation Suites
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PLANNED_SUITES.map((suite) => (
            <article
              key={suite.name}
              className="rounded border border-[#27272A] bg-[#111114] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#FAFAFA]">
                  {suite.name}
                </h3>
                <StatusBadge status="planned" label="Awaiting Run" />
              </div>
              <p className="mt-2 font-mono text-xs text-[#F59E0B]">
                Metric: {suite.target}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                {suite.methodology}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded border border-[#27272A] bg-[#18181B] p-6">
        <div className="max-w-2xl space-y-1">
          <h2 className="text-base font-semibold text-[#FAFAFA]">
            Benchmark your own agent workload on DEL-NCR-01
          </h2>
          <p className="text-xs text-[#A1A1AA]">
            Pilot cohorts can evaluate actual cold-boot, package-install, and
            exec latency directly against their own LangGraph, MCP, or browser
            automation harness.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PilotTriggerButton label="Request Pilot Evaluation" />
          <Link
            href="/architecture"
            className="rounded border border-[#27272A] bg-[#111114] px-4 py-2 font-mono text-xs text-[#FAFAFA] hover:border-[#52525B]"
          >
            View Architecture
          </Link>
        </div>
      </section>
    </div>
  );
}
