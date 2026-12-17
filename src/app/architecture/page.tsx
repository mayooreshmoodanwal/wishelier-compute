import Link from "next/link";
import { ArrowRight, Cpu, HardDrive, Network, ShieldAlert } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { ArchitectureStack } from "@/components/ArchitectureStack";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata = buildPageMetadata({
  title: "Infrastructure Architecture",
  description:
    "How Wishelier Compute isolates AI agent and untrusted code workloads using Linux/KVM, AWS Firecracker microVMs, and Jailer host restrictions.",
  path: "/architecture",
});

const LIFECYCLE_STEPS = [
  {
    state: "Create",
    detail:
      "Control plane allocates a regional slot on DEL-NCR-01 (or BOM-01 when provisioned), configures Firecracker Jailer cgroups/namespaces, attaches rootfs, and assigns an internal sandbox identifier.",
  },
  {
    state: "Start",
    detail:
      "KVM initializes the vCPU and memory allocation, booting the isolated guest Linux kernel with a minimal virtio device surface.",
  },
  {
    state: "Execute",
    detail:
      "Commands run inside the guest user-space via authenticated control-plane dispatch; active vCPU and RAM seconds are metered against the customer wallet or monthly commit.",
  },
  {
    state: "Pause",
    detail:
      "Execution halts and guest vCPU scheduling stops. Compute charges drop to ₹0.00/second. Memory/state retention depends on plan session caps and finalized snapshot policy.",
  },
  {
    state: "Snapshot",
    detail:
      "Serializes VM state and writable rootfs delta where supported (multi-day snapshots available on Agency / Scale; snapshot storage pricing pending GA confirmation).",
  },
  {
    state: "Resume",
    detail:
      "Restores guest execution from paused or snapshotted state and resumes per-second compute metering.",
  },
  {
    state: "Destroy / Expire",
    detail:
      "Terminates the Firecracker process, reclaims KVM memory, scrubs ephemeral disk allocations (10 GiB ephemeral disk on Pay-As-You-Go), and closes the billing interval.",
  },
];

export default function ArchitecturePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3 border-b border-[#27272A] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
          Infrastructure Architecture
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Linux/KVM & Firecracker microVM isolation
        </h1>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          Wishelier Compute isolates untrusted code execution, autonomous coding
          agents, and headless browser tasks inside dedicated Firecracker
          microVMs rather than shared-kernel container runtimes.
        </p>
      </header>

      <section aria-labelledby="stack-heading">
        <h2 id="stack-heading" className="sr-only">
          Nine-layer isolation stack and comparison
        </h2>
        <ArchitectureStack />
      </section>

      {/* Firecracker Technical Explanation */}
      <section className="grid gap-6 rounded border border-[#27272A] bg-[#111114] p-6 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <Cpu aria-hidden="true" className="h-4 w-4" />
            <span>Firecracker Virtual Machine Monitor</span>
          </div>
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            Why Firecracker microVMs instead of standard containers
          </h2>
          <ul className="space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
            <li>
              • Firecracker is an open-source VMM developed by AWS and built on
              Linux Kernel-based Virtual Machine (KVM) hardware virtualization.
            </li>
            <li>
              • Each microVM boots its own dedicated guest Linux kernel with a
              deliberately minimal virtio device model.
            </li>
            <li>
              • Firecracker pairs with the Jailer binary to constrain host
              privileges using chroot, cgroups, namespaces, and seccomp filters.
            </li>
            <li>
              • Hardware virtualization provides a stronger boundary for hostile
              or unpredictable AI-generated code than containers sharing one host
              kernel.
            </li>
          </ul>
        </div>

        <div className="space-y-3 rounded border border-[#27272A] bg-[#09090B] p-5">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <ShieldAlert aria-hidden="true" className="h-4 w-4" />
            <span>Realistic Security Boundaries</span>
          </div>
          <h3 className="text-sm font-semibold text-[#FAFAFA]">
            No virtualization technology is claimed to be unbreakable
          </h3>
          <p className="text-xs leading-relaxed text-[#A1A1AA]">
            Wishelier does not claim that a host kernel is completely unexposed
            or that microVMs are impossible to escape. Real isolation depends on
            the complete operational stack: KVM patches, Firecracker VMM version,
            guest kernel hardening, Jailer configuration, host egress rules, and
            incident monitoring.
          </p>
          <p className="text-xs leading-relaxed text-[#A1A1AA]">
            For workloads requiring physical tenant separation,{" "}
            <strong className="text-[#FAFAFA]">Agency / Scale</strong> offers
            dedicated bare-metal host isolation under signed agreement.
          </p>
        </div>
      </section>

      {/* Workload Lifecycle & State Retention */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <HardDrive aria-hidden="true" className="h-4 w-4" />
            <span>Workload Lifecycle & Persistence</span>
          </div>
          <h2 className="text-2xl font-semibold text-[#FAFAFA]">
            From allocation to teardown
          </h2>
          <p className="text-xs text-[#A1A1AA]">
            Ephemeral disk allocations (10 GiB on Pay-As-You-Go) are discarded
            on destruction or session expiration. Persistent multi-day snapshots
            are supported on Agency / Scale plans; exact retention rules for
            ₹0-paused wallets are documented in the Billing Policy prior to GA.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {LIFECYCLE_STEPS.map((item, idx) => (
            <div
              key={item.state}
              className="rounded border border-[#27272A] bg-[#111114] p-4"
            >
              <div className="font-mono text-xs font-semibold text-[#F59E0B]">
                0{idx + 1}. {item.state}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Networking & Egress Scope */}
      <section className="rounded border border-[#27272A] bg-[#111114] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-4">
          <div className="flex items-center gap-2">
            <Network aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
            <h2 className="text-lg font-semibold text-[#FAFAFA]">
              Networking & Egress Scope
            </h2>
          </div>
          <StatusBadge
            status="limited_availability"
            label="Host-Enforced Policies"
          />
        </div>

        <div className="mt-4 grid gap-6 md:grid-cols-2 text-xs leading-relaxed text-[#A1A1AA]">
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
              Implemented Direction
            </h3>
            <ul className="space-y-1.5">
              <li>
                • Tenant microVMs are isolated from peer tenant interfaces and
                host management networks via host-level bridge/tap filtering.
              </li>
              <li>
                • Outbound egress is subject to host firewall policy and abuse
                prevention rules defined in the{" "}
                <Link href="/legal/aup" className="text-[#F59E0B] underline">
                  Acceptable Use Policy
                </Link>
                .
              </li>
              <li>
                • Inbound execution traffic flows through the authenticated
                control plane rather than exposing raw host ports.
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
              Not Claimed as Self-Serve Features
            </h3>
            <p>
              Wishelier does not currently advertise self-serve dedicated customer
              VPCs, static public IPv4 allocations per microVM, custom
              customer-managed firewall tables, or cross-tenant private peering.
              Custom network topologies require an approved{" "}
              <strong className="text-[#FAFAFA]">Agency / Scale</strong>{" "}
              dedicated deployment agreement.
            </p>
            <p className="pt-1 font-mono text-[11px] text-[#F59E0B]">
              {siteConfig.pricing.policies.networkEgressPricing.summary}
            </p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#27272A] pt-8">
        <Link
          href="/developers"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#F59E0B] hover:text-[#FAFAFA]"
        >
          <span>Continue to Developer Documentation</span>
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/security"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA] hover:text-[#FAFAFA]"
        >
          <span>Review Security & CERT-In Operations</span>
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
