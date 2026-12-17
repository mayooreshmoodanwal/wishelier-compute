import { NextResponse, connection } from "next/server";
import { siteConfig, type RegionTelemetryState } from "@/config/site";

const VALID_TELEMETRY_STATES = new Set<RegionTelemetryState>([
  "Operational",
  "Degraded",
  "Maintenance",
  "Unavailable",
]);

export async function GET() {
  await connection();
  const endpoint = process.env.REGION_STATUS_ENDPOINT?.trim();

  if (!endpoint) {
    return NextResponse.json({
      isLiveTelemetry: false,
      telemetryMode: "configured_static",
      notice:
        "Published region availability status (no live health telemetry endpoint configured).",
      regions: siteConfig.regions,
    });
  }

  try {
    const res = await fetch(endpoint, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const upstream = (await res.json()) as Record<string, unknown>;
    const normalizedRegions = siteConfig.regions.map((region) => {
      const candidate = upstream[region.code];
      const telemetryState =
        typeof candidate === "string" &&
        VALID_TELEMETRY_STATES.has(candidate as RegionTelemetryState)
          ? (candidate as RegionTelemetryState)
          : undefined;
      return {
        ...region,
        telemetryState,
      };
    });

    return NextResponse.json({
      isLiveTelemetry: true,
      telemetryMode: "live_endpoint",
      regions: normalizedRegions,
    });
  } catch {
    return NextResponse.json(
      {
        isLiveTelemetry: false,
        telemetryMode: "configured_static_fallback",
        notice:
          "Configured live status endpoint could not be reached; returning published region availability status.",
        regions: siteConfig.regions,
      },
      { status: 200 }
    );
  }
}
