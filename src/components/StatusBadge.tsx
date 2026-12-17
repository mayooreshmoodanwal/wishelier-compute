import type { AvailabilityStatus, RegionTelemetryState } from "@/config/site";

type BadgeVariant = AvailabilityStatus | RegionTelemetryState;

const VARIANT_STYLES: Record<
  BadgeVariant,
  { border: string; bg: string; text: string; dot: string; defaultLabel: string }
> = {
  live: {
    border: "border-[#22C55E]/40",
    bg: "bg-[#22C55E]/10",
    text: "text-[#22C55E]",
    dot: "bg-[#22C55E]",
    defaultLabel: "Live",
  },
  Operational: {
    border: "border-[#22C55E]/40",
    bg: "bg-[#22C55E]/10",
    text: "text-[#22C55E]",
    dot: "bg-[#22C55E]",
    defaultLabel: "Operational",
  },
  limited_availability: {
    border: "border-[#F59E0B]/40",
    bg: "bg-[#F59E0B]/10",
    text: "text-[#F59E0B]",
    dot: "bg-[#F59E0B]",
    defaultLabel: "Limited Availability",
  },
  on_request: {
    border: "border-[#F59E0B]/40",
    bg: "bg-[#F59E0B]/10",
    text: "text-[#F59E0B]",
    dot: "bg-[#F59E0B]",
    defaultLabel: "On Request",
  },
  Degraded: {
    border: "border-[#F59E0B]/40",
    bg: "bg-[#F59E0B]/10",
    text: "text-[#F59E0B]",
    dot: "bg-[#F59E0B]",
    defaultLabel: "Degraded",
  },
  Maintenance: {
    border: "border-[#F59E0B]/40",
    bg: "bg-[#F59E0B]/10",
    text: "text-[#F59E0B]",
    dot: "bg-[#F59E0B]",
    defaultLabel: "Maintenance",
  },
  planned: {
    border: "border-[#27272A]",
    bg: "bg-[#18181B]",
    text: "text-[#A1A1AA]",
    dot: "bg-[#71717A]",
    defaultLabel: "Planned",
  },
  unavailable: {
    border: "border-[#EF4444]/40",
    bg: "bg-[#EF4444]/10",
    text: "text-[#EF4444]",
    dot: "bg-[#EF4444]",
    defaultLabel: "Unavailable",
  },
  Unavailable: {
    border: "border-[#EF4444]/40",
    bg: "bg-[#EF4444]/10",
    text: "text-[#EF4444]",
    dot: "bg-[#EF4444]",
    defaultLabel: "Unavailable",
  },
  demo: {
    border: "border-[#F59E0B]/50",
    bg: "bg-[#F59E0B]/10",
    text: "text-[#F59E0B]",
    dot: "bg-[#F59E0B]",
    defaultLabel: "DEMO",
  },
  confirmation_required: {
    border: "border-[#F59E0B]/40",
    bg: "bg-[#18181B]",
    text: "text-[#F59E0B]",
    dot: "bg-[#F59E0B]",
    defaultLabel: "Confirmation Required",
  },
};

export function StatusBadge({
  status,
  label,
  className = "",
}: {
  status: BadgeVariant;
  label?: string;
  className?: string;
}) {
  const style = VARIANT_STYLES[status];
  const text = label ?? style.defaultLabel;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider ${style.border} ${style.bg} ${style.text} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`}
      />
      <span>{text}</span>
    </span>
  );
}
