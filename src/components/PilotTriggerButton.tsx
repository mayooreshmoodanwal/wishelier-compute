"use client";

import { ArrowUpRight } from "lucide-react";
import { usePilotDialog } from "@/components/PilotDialogContext";

export function PilotTriggerButton({
  label = "Request Pilot Access",
  region = "DEL-NCR-01",
  className = "inline-flex items-center gap-1.5 rounded bg-[#F59E0B] px-4 py-2 font-mono text-xs font-semibold text-[#09090B] hover:bg-[#F59E0B]/90",
}: {
  label?: string;
  region?: "DEL-NCR-01" | "BOM-01";
  className?: string;
}) {
  const { openPilotDialog } = usePilotDialog();

  return (
    <button
      type="button"
      onClick={() => openPilotDialog({ region })}
      className={className}
    >
      <span>{label}</span>
      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
    </button>
  );
}
