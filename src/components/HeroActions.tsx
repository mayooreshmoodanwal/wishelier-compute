"use client";

import { ArrowRight, Calculator } from "lucide-react";

export function HeroActions() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href="#pilot-access"
        className="inline-flex min-h-11 items-center gap-2 rounded bg-[#F59E0B] px-5 py-2.5 font-mono text-xs font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F59E0B]/90"
      >
        <span>Request Pilot Access</span>
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </a>

      <a
        href="#cost-calculator"
        className="inline-flex min-h-11 items-center gap-2 rounded border border-[#27272A] bg-[#111114] px-5 py-2.5 font-mono text-xs font-medium text-[#FAFAFA] transition-colors duration-150 hover:border-[#52525B] hover:bg-[#18181B]"
      >
        <Calculator aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
        <span>Calculate Your Cost</span>
      </a>
    </div>
  );
}
