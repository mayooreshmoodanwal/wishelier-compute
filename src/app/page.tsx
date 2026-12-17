import Link from "next/link";
import {
  Bot,
  Code2,
  Globe,
  Cpu,
  GitBranch,
  HardDrive,
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { DEVELOPER_CODE_EXAMPLES } from "@/lib/codeExamples";
import { StatusBadge } from "@/components/StatusBadge";
import { HeroActions } from "@/components/HeroActions";
import { TerminalDemo } from "@/components/TerminalDemo";
import { ArchitectureStack } from "@/components/ArchitectureStack";
import { CodeTabs } from "@/components/CodeTabs";
import { PricingGrid } from "@/components/PricingGrid";
import { CostCalculator } from "@/components/CostCalculator";
import { RegionStatusPanel } from "@/components/RegionStatusPanel";
import { PilotAccessForm } from "@/components/PilotAccessForm";

export const metadata = buildPageMetadata({
  title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
  description: siteConfig.brand.heroSubheading,
  path: "/",
});

const USE_CASES = [
  {
    title: "AI Agent Execution",
    icon: Bot,
    description:
      "Run coding agents, autonomous tasks, and tool-using agentic workflows inside isolated Linux environments.",
  },
  {
    title: "Untrusted Code Execution",
    icon: Code2,
    description:
      "Execute user-submitted or LLM-generated code without running arbitrary processes on your main application host.",
  },
  {
    title: "Browser Automation",
    icon: Globe,
    description:
      "Run headless browsers, web-testing runners, and automated QA workloads inside disposable microVMs.",
  },
  {
    title: "Agent Backends",
    icon: Cpu,
    description:
      "Provide dedicated execution environments for LangGraph-based systems, MCP-connected agents, and custom orchestrators.",
  },
  {
    title: "CI/CD & Temporary Environments",
    icon: GitBranch,
    description:
      "Execute build steps, verification scripts, and short-lived developer jobs with per-second compute metering.",
  },
  {
    title: "Persistent Agent Sessions",
    icon: HardDrive,
    description:
      "Preserve execution state across pause, snapshot, and resume workflows, subject to plan session limits and policy.",
  },
];

const AUDIENCES = [
  {
    role: "Developers",
    focus:
      "Fast integration via HTTP APIs, transparent per-second INR metering, and predictable session limits.",
  },
  {
    role: "Technical Founders & CTOs",
    focus:
      "Clear Linux/KVM + Firecracker isolation boundaries, operational tradeoffs, and realistic scaling limits.",
  },
  {
    role: "AI Studios & SaaS Teams",
    focus:
      "India-hosted execution infrastructure in Delhi NCR with direct founder-level engineering support.",
  },
  {
    role: "Enterprise & Procurement",
    focus:
      "Documented Indian residency scope, GST invoicing (SAC 998315), KYC clarity, CERT-In readiness, and contractual SLAs.",
  },
];

export default function HomePage() {
  return (
    <div className="divide-y divide-[#27272A]">
      {/* HERO SECTION */}
      <section className="infra-grid-bg py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            {/* Region Indicator Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded border border-[#22C55E]/40 bg-[#22C55E]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#22C55E]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"
                />
                DEL-NCR-01 · LIVE
              </span>
              <span className="rounded border border-[#27272A] bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
                Mumbai (BOM-01): <span className="text-[#F59E0B]">On Request</span>
              </span>
              <span className="rounded border border-[#27272A] bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
                Bengaluru (BLR-01): Planned Q2 2027
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                {siteConfig.brand.heroHeadline}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#A1A1AA]">
                {siteConfig.brand.heroSubheading}
              </p>
            </div>

            <HeroActions />

            {/* Concise Technical Baseline Strip */}
            <dl className="grid grid-cols-2 gap-3 border-t border-[#27272A] pt-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                  Virtualization
                </dt>
                <dd className="mt-1 font-mono text-xs text-[#FAFAFA]">
                  Linux / KVM + Firecracker
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                  Reference Sandbox
                </dt>
                <dd className="mt-1 font-mono text-xs text-[#F59E0B]">
                  2 vCPU + 4 GiB = ₹9.00/hr
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                  Paused Compute
                </dt>
                <dd className="mt-1 font-mono text-xs text-[#22C55E]">
                  ₹0.00/sec (excl. storage)
                </dd>
              </div>
            </dl>
          </div>

          {/* Interactive [ DEMO ] Terminal */}
          <div className="lg:col-span-6">
            <TerminalDemo />
          </div>
        </div>
      </section>

      {/* USE CASES & AUDIENCES */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
              Execution Workloads
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
              Isolated Linux environments — not a model API or generic VPS
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Wishelier Compute provides programmatic execution infrastructure for
              autonomous agents and untrusted workloads. It is an execution
              layer, not a GPU model-training platform.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded border border-[#27272A] bg-[#111114] p-5"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
                  <h3 className="mt-3 text-sm font-semibold text-[#FAFAFA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Target Audiences */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((aud) => (
              <div
                key={aud.role}
                className="rounded border border-[#27272A] bg-[#09090B] p-4"
              >
                <p className="font-mono text-xs font-semibold text-[#FAFAFA]">
                  {aud.role}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {aud.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INFRASTRUCTURE ARCHITECTURE */}
      <section id="architecture" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                Architecture
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                Hardware-virtualized Firecracker microVMs on Linux/KVM
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Each sandbox runs its own guest Linux kernel inside a minimal
                Firecracker virtual machine monitor wrapped by Jailer host
                controls, establishing a stronger isolation boundary than
                shared-kernel containers.
              </p>
            </div>
            <Link
              href="/architecture"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#FAFAFA]"
            >
              <span>Full Architecture Spec</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ArchitectureStack />
        </div>
      </section>

      {/* DEVELOPER EXPERIENCE & QUICKSTART */}
      <section id="developers" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                Developer Experience
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                Create, execute, pause, resume, and destroy via HTTP API
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                {siteConfig.developer.sdkNotice}
              </p>
            </div>
            <Link
              href="/developers"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#FAFAFA]"
            >
              <span>Developer Documentation</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <CodeTabs
            tabs={DEVELOPER_CODE_EXAMPLES}
            title="Sandbox Lifecycle HTTP Examples"
          />
        </div>
      </section>

      {/* BENCHMARKS METHODOLOGY STRIP */}
      <section id="benchmarks" className="bg-[#111114]/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded border border-[#27272A] bg-[#111114] p-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                  Benchmarks & Verification
                </span>
                <StatusBadge
                  status="confirmation_required"
                  label="Results Pending Publication"
                />
              </div>
              <h2 className="text-xl font-semibold text-[#FAFAFA]">
                No synthetic or unverified benchmark claims
              </h2>
              <p className="text-xs leading-relaxed text-[#A1A1AA]">
                Wishelier does not publish fabricated cold-start milliseconds,
                uptime histories, or unsubstantiated competitor savings ratios.
                Reproducible DEL-NCR-01 bare-metal percentiles (p50/p95/p99),
                kernel profile, and methodology notes will be published once
                verified production runs complete.
              </p>
            </div>

            <Link
              href="/benchmarks"
              className="inline-flex shrink-0 items-center gap-2 rounded border border-[#27272A] bg-[#18181B] px-4 py-2.5 font-mono text-xs font-medium text-[#FAFAFA] transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#F59E0B]"
            >
              <span>Inspect Benchmark Protocol</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* PRICING & COST CALCULATOR */}
      <section id="pricing" className="py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                Pricing & Billing (INR)
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                Predictable per-second CPU & RAM rates. GST shown separately.
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Prepaid wallet billing for Pay-As-You-Go and Startup / Pro;
                prepaid monthly compute commitment for Agency / Scale.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#FAFAFA]"
            >
              <span>Full Billing, Wallet & SLA Details</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <PricingGrid />
          <CostCalculator />
        </div>
      </section>

      {/* REGIONS & DATA RESIDENCY */}
      <section id="regions" className="py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                Regions & Data Residency
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                {siteConfig.compliance.indiaDataResidencyStatement}
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                DEL-NCR-01 is the primary live launch region. Mumbai (BOM-01) is
                provisioned on request, and Bengaluru (BLR-01) is planned for
                Q2 2027.
              </p>
            </div>
            <Link
              href="/regions"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#FAFAFA]"
            >
              <span>Residency Scope & Status</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <RegionStatusPanel />
        </div>
      </section>

      {/* SECURITY & COMPLIANCE OVERVIEW */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded border border-[#27272A] bg-[#111114] p-6">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    aria-hidden="true"
                    className="h-4 w-4 text-[#F59E0B]"
                  />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                    Security & CERT-In Operations
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-semibold text-[#FAFAFA]">
                  Four-stage incident response & Section 70B(6) readiness
                </h2>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
                  <li>
                    • 180-day rolling ICT security log retention within Indian
                    jurisdiction (separate from 5-year subscriber KYC record
                    obligations).
                  </li>
                  <li>
                    • System clock synchronization configured against NIC/NPL or
                    NIC/NPL-traceable NTP servers.
                  </li>
                  <li>
                    • Statutory 6-hour CERT-In reporting window for reportable
                    cybersecurity incidents, paired with internal 0–2h
                    detection/containment and 24h customer notice targets.
                  </li>
                </ul>
              </div>

              <div className="mt-6 border-t border-[#27272A] pt-4">
                <Link
                  href="/security"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#FAFAFA]"
                >
                  <span>Inspect Security Architecture & Incident Stages</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded border border-[#27272A] bg-[#111114] p-6">
              <div>
                <div className="flex items-center gap-2">
                  <FileCheck2
                    aria-hidden="true"
                    className="h-4 w-4 text-[#F59E0B]"
                  />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                    Compliance & Audit Roadmap
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-semibold text-[#FAFAFA]">
                  Clear separation of live controls vs. 2027 roadmap
                </h2>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
                  <li>
                    • Organizational ISO/IEC 27001 and SOC 2 Type I audits are{" "}
                    <span className="text-[#FAFAFA]">Planned for 2027</span>{" "}
                    (Wishelier does not yet hold these certifications).
                  </li>
                  <li>
                    • Designed with India’s DPDP framework in mind, tracking
                    Rule 7’s scheduled commencement on{" "}
                    <span className="font-mono text-[#FAFAFA]">
                      13 May 2027
                    </span>
                    .
                  </li>
                  <li>
                    •{" "}
                    {siteConfig.compliance.noTrainingClarification}
                  </li>
                </ul>
              </div>

              <div className="mt-6 border-t border-[#27272A] pt-4">
                <Link
                  href="/compliance"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#FAFAFA]"
                >
                  <span>Review Compliance & DPDP Disclosure</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER / ABOUT SNIPPET */}
      <section className="bg-[#111114]/40 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded border border-[#27272A] bg-[#111114] p-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                <span>
                  Founded in {siteConfig.brand.location} ·{" "}
                  {siteConfig.brand.founder}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-[#FAFAFA]">
                Built for Indian AI teams moving from chat to autonomous execution
              </h2>
              <p className="text-xs leading-relaxed text-[#A1A1AA]">
                {siteConfig.brand.founderPositioning} Wishelier Compute focuses
                on isolated execution environments with INR-based usage billing,
                India-hosted infrastructure, and direct founder-level
                engineering support.
              </p>
            </div>
            <Link
              href="/about"
              className="inline-flex shrink-0 items-center gap-2 rounded border border-[#27272A] bg-[#18181B] px-4 py-2.5 font-mono text-xs font-medium text-[#FAFAFA] transition-colors duration-150 hover:border-[#52525B]"
            >
              <span>About Wishelier</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* PILOT ACCESS FORM */}
      <section id="pilot-access" className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded border border-[#27272A] bg-[#111114] p-6 sm:p-8">
            <PilotAccessForm />
          </div>
        </div>
      </section>
    </div>
  );
}
