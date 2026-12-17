"use client";

import { useState } from "react";
import { Layers, Shield, PauseCircle, TerminalSquare, Network } from "lucide-react";

interface StackLayer {
  level: number;
  title: string;
  subsystem: string;
  boundary: string;
  description: string;
}

const STACK_LAYERS: StackLayer[] = [
  {
    level: 9,
    title: "API & Control-Plane Orchestration",
    subsystem: "Lifecycle scheduler, metering & tenant quota checks",
    boundary: "Control Plane",
    description:
      "Authenticates API keys, schedules sandbox placement onto regional host capacity, records per-second compute intervals, and dispatches lifecycle commands.",
  },
  {
    level: 8,
    title: "Workload Execution Environment",
    subsystem: "Agent processes, toolchains, headless browsers, build runners",
    boundary: "Inside Guest",
    description:
      "Isolated user-space rootfs where AI coding agents, Python/Node runtimes, and untrusted commands run without direct access to host sockets or peer tenants.",
  },
  {
    level: 7,
    title: "Guest Linux Kernel",
    subsystem: "Per-microVM dedicated kernel image",
    boundary: "Kernel Isolation",
    description:
      "Each microVM boots its own guest Linux kernel rather than sharing the host OS kernel across containers.",
  },
  {
    level: 6,
    title: "Guest MicroVM",
    subsystem: "Minimal virtualized machine (virtio-net, virtio-blk, serial)",
    boundary: "Hardware Virtualization",
    description:
      "Deliberately minimal virtual device surface reduces emulated hardware attack area compared to full-featured general-purpose hypervisors.",
  },
  {
    level: 5,
    title: "Jailer & Host-Level Restrictions",
    subsystem: "chroot, cgroups, namespaces, seccomp & dropped privileges",
    boundary: "VMM Containment",
    description:
      "Firecracker's Jailer process isolates each VMM instance with constrained syscalls, resource cgroups, and filesystem boundaries on the host.",
  },
  {
    level: 4,
    title: "Firecracker Virtual Machine Monitor",
    subsystem: "AWS open-source VMM built in Rust",
    boundary: "Hypervisor Layer",
    description:
      "Lightweight VMM designed specifically for multi-tenant serverless and sandbox workloads with fast boot paths and snapshot support.",
  },
  {
    level: 3,
    title: "KVM Hardware Virtualization",
    subsystem: "Linux Kernel-based Virtual Machine (VT-x / AMD-V)",
    boundary: "CPU Hardware Boundary",
    description:
      "Enforces CPU and memory separation in hardware virtualization extensions rather than relying purely on Linux namespaces.",
  },
  {
    level: 2,
    title: "Linux Host Operating System",
    subsystem: "Hardened host kernel, NIC/NPL NTP sync & audit logging",
    boundary: "Host OS",
    description:
      "Manages physical hardware, KVM scheduling, host firewall/egress enforcement, and 180-day security log retention within Indian jurisdiction.",
  },
  {
    level: 1,
    title: "Bare-Metal Host Infrastructure",
    subsystem: "Dedicated physical servers in Delhi NCR (DEL-NCR-01)",
    boundary: "Physical Infrastructure",
    description:
      "Physical compute nodes hosted in Indian data center facilities; eligible Agency / Scale contracts support dedicated single-tenant host allocation.",
  },
];

const COMPARISON_ROWS = [
  {
    area: "Kernel",
    container: "Shares host kernel",
    microvm: "Separate guest kernel",
  },
  {
    area: "Isolation boundary",
    container: "OS-level isolation (namespaces, cgroups, seccomp)",
    microvm: "Hardware virtualization (KVM + VMM)",
  },
  {
    area: "Startup",
    container: "Usually very fast",
    microvm: "Designed for fast VM startup",
  },
  {
    area: "Resource overhead",
    container: "Generally lower",
    microvm: "Includes guest kernel and VM overhead",
  },
  {
    area: "Workload separation",
    container: "Container isolation mechanisms",
    microvm: "VM isolation boundary",
  },
  {
    area: "Typical applications",
    container: "Application deployment",
    microvm: "Isolated execution and sandbox workloads",
  },
];

const PILLARS = [
  {
    title: "1. Isolation",
    icon: Shield,
    body: "Dedicated Firecracker microVM execution boundaries for supported workloads. Security depends on the complete stack: KVM, Firecracker version, guest kernel, Jailer configuration, host network controls, and patching.",
  },
  {
    title: "2. Hibernation",
    icon: PauseCircle,
    body: "Pause, snapshot, and resume lifecycle support. Paused compute (CPU and RAM) is billed at ₹0.00/second under published compute rates; separate storage, snapshot, or egress rates apply where applicable.",
  },
  {
    title: "3. Developer Integration",
    icon: TerminalSquare,
    body: "Programmatic lifecycle control via API, CLI workflows, and language integration examples designed for LangGraph, MCP-connected agents, and automated QA pipelines.",
  },
  {
    title: "4. Network Controls",
    icon: Network,
    body: "Host-enforced isolation and egress policy controls. Dedicated customer VPCs, arbitrary public IPs, and custom per-VM private peering are not advertised as self-serve features unless explicitly provisioned.",
  },
];

export function ArchitectureStack() {
  const [selectedLevel, setSelectedLevel] = useState<number>(4);
  const selectedLayer =
    STACK_LAYERS.find((l) => l.level === selectedLevel) ?? STACK_LAYERS[0];

  return (
    <div className="space-y-10">
      {/* Interactive 9-Layer Execution Stack */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded border border-[#27272A] bg-[#111114] p-4 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between border-b border-[#27272A] pb-2.5">
            <div className="flex items-center gap-2">
              <Layers aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
                9-Layer Isolation Architecture
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#A1A1AA]">
              Select a layer to inspect
            </span>
          </div>

          <div className="space-y-1.5" role="list" aria-label="Infrastructure stack layers">
            {STACK_LAYERS.map((layer) => {
              const active = layer.level === selectedLevel;
              return (
                <button
                  key={layer.level}
                  type="button"
                  onClick={() => setSelectedLevel(layer.level)}
                  aria-pressed={active}
                  className={`flex w-full items-center justify-between gap-3 rounded border px-3 py-2 text-left transition-colors duration-150 ${
                    active
                      ? "border-[#F59E0B] bg-[#18181B] text-[#FAFAFA]"
                      : "border-[#27272A] bg-[#09090B] text-[#A1A1AA] hover:border-[#52525B] hover:text-[#FAFAFA]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="font-mono text-xs text-[#F59E0B]">
                      L{layer.level}
                    </span>
                    <span className="truncate text-xs font-medium text-[#FAFAFA]">
                      {layer.title}
                    </span>
                  </div>
                  <span className="shrink-0 rounded border border-[#27272A] bg-[#111114] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                    {layer.boundary}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Layer Inspector + Technical Clarification */}
        <div className="flex flex-col justify-between gap-4 rounded border border-[#27272A] bg-[#111114] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#F59E0B]">
                LAYER {selectedLayer.level} · {selectedLayer.boundary.toUpperCase()}
              </span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-[#FAFAFA]">
              {selectedLayer.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
              {selectedLayer.subsystem}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              {selectedLayer.description}
            </p>
          </div>

          <div className="rounded border border-[#27272A] bg-[#09090B] p-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
              Defense-in-Depth Boundary Note
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
              Firecracker microVMs use KVM hardware virtualization and a minimal
              device model alongside Jailer host restrictions to establish a
              stronger isolation boundary than shared-kernel containers. However,
              no virtualization boundary is inherently immune: overall security
              depends on KVM, Firecracker version, guest kernels, Jailer rules,
              network controls, patching, and operational discipline.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="overflow-hidden rounded border border-[#27272A] bg-[#111114]">
        <div className="border-b border-[#27272A] bg-[#18181B] px-5 py-3">
          <h3 className="text-sm font-semibold text-[#FAFAFA]">
            Traditional Containers vs. Firecracker MicroVMs
          </h3>
        </div>
        <div
          tabIndex={0}
          role="region"
          aria-label="Comparison between traditional containers and Firecracker microVMs"
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#27272A] bg-[#09090B] font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                <th scope="col" className="px-5 py-3">
                  Area
                </th>
                <th scope="col" className="px-5 py-3">
                  Traditional Container
                </th>
                <th scope="col" className="px-5 py-3 text-[#F59E0B]">
                  Firecracker MicroVM
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272A]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.area} className="hover:bg-[#18181B]/40">
                  <th
                    scope="row"
                    className="px-5 py-3 font-mono text-xs font-medium text-[#FAFAFA]"
                  >
                    {row.area}
                  </th>
                  <td className="px-5 py-3 text-xs text-[#A1A1AA]">
                    {row.container}
                  </td>
                  <td className="px-5 py-3 text-xs text-[#FAFAFA]">
                    {row.microvm}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4 Architectural Pillars */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded border border-[#27272A] bg-[#111114] p-5"
            >
              <Icon aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
              <h3 className="mt-3 text-sm font-semibold text-[#FAFAFA]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                {pillar.body}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
