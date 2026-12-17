import Link from "next/link";
import { MapPin, Mail, Terminal } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { PilotTriggerButton } from "@/components/PilotTriggerButton";

export const metadata = buildPageMetadata({
  title: "About Wishelier Compute",
  description:
    "Founded in Delhi NCR by Ayush Kumar Singh to build India-hosted Firecracker microVM execution infrastructure for AI agents and developer workloads.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <header className="space-y-3 border-b border-[#27272A] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
          About Wishelier Compute
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          India-hosted execution infrastructure for AI agents
        </h1>
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#A1A1AA]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[#F59E0B]" />
            {siteConfig.brand.location}
          </span>
          <span>Founder: {siteConfig.brand.founder}</span>
        </div>
      </header>

      <article className="space-y-6 rounded border border-[#27272A] bg-[#111114] p-6 sm:p-8">
        <div className="space-y-4 text-sm leading-relaxed text-[#FAFAFA]/90">
          <p>
            Wishelier Compute was built in Delhi NCR by{" "}
            <strong className="text-[#FAFAFA]">Ayush Kumar Singh</strong>, a
            systems and AI/ML engineer focused on decentralized compute
            orchestration, agentic backends, and developer infrastructure.
          </p>
          <p>
            The platform started from a practical engineering bottleneck: as
            Indian AI studios and SaaS teams move from chatbots to autonomous
            agents, they need reliable, isolated environments in which those
            agents can execute code, interact with tools and run workloads.
          </p>
          <p>
            Wishelier Compute is being built to make that execution
            infrastructure available closer to Indian developers and businesses,
            with INR-based usage pricing, India-hosted infrastructure and direct
            founder-level engineering support.
          </p>
        </div>

        <blockquote className="border-l-2 border-[#F59E0B] bg-[#09090B] px-4 py-3 text-xs leading-relaxed text-[#A1A1AA]">
          &ldquo;{siteConfig.brand.founderPositioning}&rdquo; —{" "}
          <span className="font-mono text-[#FAFAFA]">
            {siteConfig.brand.founder}
          </span>
        </blockquote>
      </article>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <Terminal aria-hidden="true" className="h-4 w-4" />
            <span>What Wishelier Focuses On</span>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
            <li>
              • Dedicated Linux/KVM and Firecracker microVM execution sandboxes
              with per-second CPU and memory metering in INR.
            </li>
            <li>
              • Honest separation between live infrastructure (DEL-NCR-01),
              on-request capacity (BOM-01), and planned regions (BLR-01 Q2 2027).
            </li>
            <li>
              • Transparent legal, tax (SAC 998315), and regulatory boundaries
              for Indian engineering and procurement teams.
            </li>
          </ul>
        </div>

        <div className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <Mail aria-hidden="true" className="h-4 w-4" />
            <span>Direct Engineering Contact</span>
          </div>
          <p className="text-xs leading-relaxed text-[#A1A1AA]">
            For pilot onboarding, architecture reviews, or enterprise dedicated
            node inquiries, reach the founder directly:
          </p>
          <p className="font-mono text-sm text-[#FAFAFA]">
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="underline underline-offset-2 hover:text-[#F59E0B]"
            >
              {siteConfig.brand.email}
            </a>
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <PilotTriggerButton label="Request Pilot Access" />
            <Link
              href="/architecture"
              className="rounded border border-[#27272A] bg-[#09090B] px-4 py-2 font-mono text-xs text-[#FAFAFA] hover:border-[#52525B]"
            >
              Architecture Spec
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
