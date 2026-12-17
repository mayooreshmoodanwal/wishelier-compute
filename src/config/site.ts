export type AvailabilityStatus =
  | "live"
  | "limited_availability"
  | "on_request"
  | "planned"
  | "unavailable"
  | "demo"
  | "confirmation_required";

export type RegionTelemetryState =
  | "Operational"
  | "Degraded"
  | "Maintenance"
  | "Unavailable";

export interface RegionDefinition {
  code: string;
  name: string;
  country: string;
  status: Exclude<AvailabilityStatus, "demo" | "confirmation_required">;
  label: string;
  target?: string;
  description: string;
  bookableInPilot: boolean;
}

export interface PlanDefinition {
  id: "payg" | "pro" | "scale";
  name: string;
  monthlyPrice: number;
  monthlyCommit?: boolean;
  minimumWalletTopUp?: number;
  monthlyComputeCredit?: number;
  maxConcurrentSandboxes?: number;
  minConcurrentSandboxes?: number;
  maxSessionHours?: number;
  ephemeralDiskGiB?: number;
  customBaseImages?: boolean;
  multiDaySnapshots?: boolean;
  dedicatedBareMetalIsolation?: boolean;
  priorityEngineeringSupport?: boolean;
  support: string[];
  matchedPilotCredit?: number;
  billingType:
    | "prepaid_wallet"
    | "monthly_subscription_prepaid"
    | "prepaid_monthly_commit";
  availabilitySummary: string;
  slaSummary: string;
  slaEligible: boolean | "eligible_contracts_only";
  highlights: string[];
  restrictions: string[];
}

export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const siteConfig = {
  brand: {
    name: "Wishelier Compute",
    shortName: "Wishelier",
    legalEntityPlaceholder: "[Pending Legal Entity Name]",
    registeredAddressPlaceholder:
      "[Pending Registered Office Address — Delhi NCR, India]",
    founder: "Ayush Kumar Singh",
    founderRole: "Founder & Systems Architect",
    founderPositioning:
      "Founder of Wishelier, focused on building developer infrastructure and execution systems for AI-driven applications.",
    location: "Delhi NCR, India",
    email: "founder@wishelier.in",
    securityEmail: "security@wishelier.in",
    securityAliasConfigured: false,
    website: "https://wishelier.in",
    tagline: "India-hosted execution infrastructure for AI agents.",
    heroHeadline: "Execution infrastructure for AI agents. Hosted in India.",
    heroSubheading:
      "Launch isolated Firecracker microVM environments for AI agents, coding tasks and automation workloads. Meter CPU and memory by the second, with India-based execution infrastructure.",
    copyrightStartYear: 2026,
  },

  navigation: [
    {
      label: "Architecture",
      href: "/architecture",
      description: "Linux/KVM, Firecracker microVMs, Jailer & isolation stack",
    },
    {
      label: "Developers",
      href: "/developers",
      description: "Quickstart, illustrative API examples, limits & lifecycle",
    },
    {
      label: "Benchmarks",
      href: "/benchmarks",
      description: "Reproducibility protocol & pending evaluation status",
    },
    {
      label: "Pricing",
      href: "/pricing",
      description: "Per-second INR rates, plans, cost calculator & GST rules",
    },
    {
      label: "Security",
      href: "/security",
      description: "Isolation controls, CERT-In operations & incident stages",
    },
    {
      label: "Compliance",
      href: "/compliance",
      description: "India residency scope, DPDP timeline & audit roadmap",
    },
    {
      label: "About",
      href: "/about",
      description: "Founder background, engineering mission & direct contact",
    },
  ] satisfies NavItem[],

  regions: [
    {
      code: "DEL-NCR-01",
      name: "Delhi NCR",
      country: "India",
      status: "live",
      label: "Live",
      description:
        "Primary launch region for early customers and initial launch operations.",
      bookableInPilot: true,
    },
    {
      code: "BOM-01",
      name: "Mumbai",
      country: "India",
      status: "on_request",
      label: "On Request",
      description:
        "Provisioned on demand, subject to infrastructure availability and confirmation.",
      bookableInPilot: true,
    },
    {
      code: "BLR-01",
      name: "Bengaluru",
      country: "India",
      status: "planned",
      label: "Planned",
      target: "Q2 2027",
      description:
        "Planned early availability for dedicated Agency / Scale clusters.",
      bookableInPilot: false,
    },
  ] satisfies RegionDefinition[],

  pricing: {
    currency: "INR" as const,
    currencySymbol: "₹",
    taxExclusive: true,
    explanatoryNote:
      "All listed prices are exclusive of applicable GST. Additional storage, snapshots, networking, egress or other services may be billed separately where applicable.",

    rates: {
      cpuPerVcpuSecond: 0.00075,
      memoryPerGiBSecond: 0.00025,
      cpuPerVcpuHour: 2.7,
      memoryPerGiBHour: 0.9,
    },

    referenceSandbox: {
      vcpu: 2,
      memoryGiB: 4,
      cpuCostPerHour: 5.4,
      memoryCostPerHour: 3.6,
      pricePerHour: 9.0,
      pausedComputePricePerSecond: 0,
      pausedCaveat:
        "₹0.00/second applies strictly to paused or hibernated compute (CPU and RAM). Separate storage, snapshot, disk, backup or network charges apply where applicable.",
    },

    minimumWalletTopUp: 500,

    plans: [
      {
        id: "payg",
        name: "Pay-As-You-Go",
        monthlyPrice: 0,
        minimumWalletTopUp: 500,
        maxConcurrentSandboxes: 15,
        maxSessionHours: 1,
        ephemeralDiskGiB: 10,
        matchedPilotCredit: 2000,
        billingType: "prepaid_wallet",
        support: ["Email support"],
        availabilitySummary: "Best-effort availability",
        slaSummary: "No contractual financial uptime SLA",
        slaEligible: false,
        highlights: [
          "₹0/month base commitment",
          "Prepaid wallet (minimum top-up ₹500)",
          "Up to 15 concurrent sandboxes",
          "Maximum 1-hour active session",
          "10 GiB ephemeral disk per sandbox",
          "Per-second CPU & RAM billing",
          "1:1 matched pilot credit up to ₹2,000",
        ],
        restrictions: [
          "Best-effort availability only",
          "No contractual financial uptime SLA",
          "Auto-pauses active sandboxes if wallet reaches ₹0",
        ],
      },
      {
        id: "pro",
        name: "Startup / Pro",
        monthlyPrice: 2999,
        monthlyComputeCredit: 1500,
        maxConcurrentSandboxes: 100,
        maxSessionHours: 24,
        customBaseImages: true,
        support: ["Slack", "WhatsApp", "Email"],
        matchedPilotCredit: 5000,
        billingType: "monthly_subscription_prepaid",
        availabilitySummary: "Best-effort availability",
        slaSummary: "No contractual financial uptime SLA",
        slaEligible: false,
        highlights: [
          "₹2,999/month prepaid subscription",
          "₹1,500 monthly compute credit included",
          "Up to 100 concurrent sandboxes",
          "Up to 24-hour persistent sessions",
          "Custom base images supported",
          "Direct Slack and WhatsApp support",
          "1:1 matched pilot credit up to ₹5,000",
        ],
        restrictions: [
          "Best-effort availability only",
          "No contractual financial uptime SLA",
          "Credit rollover & expiry terms require confirmation",
        ],
      },
      {
        id: "scale",
        name: "Agency / Scale",
        monthlyPrice: 35000,
        monthlyCommit: true,
        minConcurrentSandboxes: 500,
        multiDaySnapshots: true,
        dedicatedBareMetalIsolation: true,
        priorityEngineeringSupport: true,
        support: ["Priority engineering support", "Dedicated channel"],
        billingType: "prepaid_monthly_commit",
        availabilitySummary:
          "Dedicated or multi-node deployment arrangements, subject to signed agreement",
        slaSummary:
          "Eligible dedicated or multi-node contracts may receive 99.9% monthly uptime SLA",
        slaEligible: "eligible_contracts_only",
        highlights: [
          "₹35,000/month prepaid monthly compute commitment",
          "500+ concurrent sandboxes",
          "Multi-day snapshots",
          "Dedicated bare-metal host isolation option",
          "Priority engineering support",
          "Dedicated / multi-node options under signed agreement",
          "99.9% monthly uptime SLA on eligible contracts",
        ],
        restrictions: [
          "SLA is not attached automatically to every Scale subscription",
          "Postpaid Net-15 (NEFT/RTGS/IMPS) only under signed annual/enterprise agreement",
        ],
      },
    ] satisfies PlanDefinition[],

    gst: {
      rate: 0.18,
      percentage: 18,
      sacCode: "998315",
      sacDescription:
        "Hosting and information technology infrastructure provisioning services",
      inputTaxCredit: "subject_to_eligibility",
      disclosure:
        "Applicable GST is charged separately. Eligible registered business customers may be able to claim Input Tax Credit subject to applicable GST law, invoice requirements and their individual eligibility.",
      gstin: null as string | null,
      gstinVerified: false,
      caReviewRequired: true,
    },

    policies: {
      snapshotStoragePricing: {
        status: "confirmation_required" as AvailabilityStatus,
        summary:
          "Snapshot storage rates are not yet finalized and will be published prior to general availability billing.",
      },
      networkEgressPricing: {
        status: "confirmation_required" as AvailabilityStatus,
        summary:
          "Outbound egress allowances and per-GiB overage pricing require confirmation prior to general availability.",
      },
      creditRules: {
        status: "confirmation_required" as AvailabilityStatus,
        summary:
          "Included monthly credit application order, rollover behavior, promotional pilot credit expiry window, and refund eligibility require commercial and legal confirmation before general availability.",
      },
      walletSuspension: {
        triggerBalance: 0,
        behavior:
          "When wallet balance reaches ₹0, active sandboxes automatically pause according to the platform suspension policy. Customer data is not silently destroyed.",
        recoveryDetailsStatus: "confirmation_required" as AvailabilityStatus,
        recoverySummary:
          "Exact retention windows for in-memory state, snapshots, and ephemeral disk data pending wallet replenishment are finalized in the Billing Policy prior to launch.",
      },
    },
  },

  payments: {
    prepaidMethods: [
      "UPI",
      "Indian Credit Cards",
      "Indian Debit Cards",
      "NetBanking",
    ],
    plannedGateways: ["Cashfree", "Razorpay"],
    gatewayConfigured: false,
    enterprisePostpaid: {
      available: "signed_enterprise_only",
      terms: "Net-15",
      methods: ["NEFT", "RTGS", "IMPS"],
      selfServeAvailable: false,
    },
  },

  sla: {
    eligiblePlan: "Agency / Scale",
    eligibleContracts: ["Dedicated", "Multi-Node"],
    ineligiblePlans: ["Pay-As-You-Go", "Startup / Pro", "Self-serve single-node"],
    targetMonthlyUptime: 99.9,
    credits: [
      {
        rangeLabel: "99.0% to below 99.9%",
        min: 99.0,
        maxExclusive: 99.9,
        creditPercent: 10,
      },
      {
        rangeLabel: "95.0% to below 99.0%",
        min: 95.0,
        maxExclusive: 99.0,
        creditPercent: 25,
      },
      {
        rangeLabel: "Below 95.0%",
        min: 0,
        maxExclusive: 95.0,
        creditPercent: 50,
      },
    ],
    maxCreditCapPercent: 50,
    scheduledMaintenanceNoticeHours: 48,
    remedy: "service_credits_only",
    remedyDescription:
      "Service credits only, applied automatically to the next invoice. No cash refunds under this SLA remedy.",
    exclusions: [
      "Scheduled maintenance with at least 48 hours' advance notice",
      "Customer-caused resource exhaustion",
      "Force majeure events",
    ],
  },

  compliance: {
    indiaDataResidencyStatement:
      "Designed to keep customer workloads and platform data within Indian infrastructure.",
    full100PercentResidencyVerified: false,
    noCustomerCodeTraining: true,
    noTrainingClarification:
      "Wishelier does not use customer code or customer workloads to train AI models, subject to platform architecture, contractual terms and verified subprocessor scope.",
    certInLogRetentionDays: 180,
    certInIncidentReportingHours: 6,
    certInSubscriberRecordRetentionYears: 5,
    dpdpFrameworkStatement:
      "Designed with India's Digital Personal Data Protection framework in mind.",
    dpdpRulesPublishedDate: "2025-11-13",
    dpdpRule7EffectiveTarget: "2027-05-13",
    iso27001Roadmap: "Planned for 2027",
    soc2Type1Roadmap: "Planned for 2027",
    ntpSources: [
      "NIC NTP servers",
      "NPL NTP servers",
      "NTP servers traceable to NIC or NPL",
    ],
    infrastructureProviderNote:
      "Underlying infrastructure providers may maintain independent security certifications and assurance reports (such as facility-level ISO/IEC 27001 certifications and SOC 2 Type II independent attestation reports). Details are provided for the facilities and services applicable to each deployment.",
    providerEvidenceConfirmed: false,
  },

  incidentResponse: {
    stages: [
      {
        stage: 1,
        name: "Detection and containment",
        timeframeLabel: "Internal operational target: 0–2 hours",
        isStatutoryDeadline: false,
        summary:
          "Automated host and network anomaly alerts trigger triage; isolate affected microVMs or bare-metal nodes where appropriate, preserve security logs, maintain NIC/NPL-traceable NTP clock sync, and limit further exposure.",
        clarification:
          "0–2 hours is Wishelier's internal operational target, not a statutory CERT-In deadline.",
      },
      {
        stage: 2,
        name: "CERT-In reporting",
        timeframeLabel: "Within 6 hours (statutory for reportable incidents)",
        isStatutoryDeadline: true,
        summary:
          "Reportable cybersecurity incidents are reported to CERT-In within six hours of noticing the incident or being brought to notice under Section 70B(6) Directions.",
        clarification:
          "Applies to reportable cybersecurity incidents defined under applicable CERT-In Directions, not every routine service interruption.",
      },
      {
        stage: 3,
        name: "Customer and Data Principal communication",
        timeframeLabel:
          "Customer target: within 24 hours · DPDP Rule 7 Board update: within 72 hours",
        isStatutoryDeadline: false,
        summary:
          "Internal target to notify affected customers within 24 hours once assessed sufficiently to share incident nature, known scope, containment steps, and recommended actions (e.g., API-key rotation).",
        clarification:
          "The 24-hour customer notification target is internal. Separately, once DPDP Rule 7 takes effect (scheduled 13 May 2027), affected Data Principals and the Data Protection Board receive intimation without delay, with detailed information due to the Board within 72 hours (or longer if permitted)—that 72-hour deadline applies to Board reporting, not customer notice.",
      },
      {
        stage: 4,
        name: "Root cause analysis",
        timeframeLabel: "Internal target: within 5 business days",
        isStatutoryDeadline: false,
        summary:
          "Provide affected customers a written post-incident report covering root cause, impact scope, containment, remediation, and preventive measures where incident circumstances permit.",
        clarification:
          "5 business days is an internal engineering target; complex forensic investigations may take longer.",
      },
    ],
  },

  developer: {
    apiBaseUrlEnvVar: "API_BASE_URL",
    apiKeyEnvVar: "WISHELIER_API_KEY",
    sdkStatus: "illustrative_http" as const,
    sdkNotice:
      "Public SDK packages (PyPI / npm) are not yet published. The examples below use illustrative HTTP endpoints and environment placeholders until production API endpoints are finalized.",
    limits: [
      {
        metric: "Concurrent sandboxes (Pay-As-You-Go)",
        value: "Up to 15",
        status: "confirmed",
      },
      {
        metric: "Concurrent sandboxes (Startup / Pro)",
        value: "Up to 100",
        status: "confirmed",
      },
      {
        metric: "Concurrent sandboxes (Agency / Scale)",
        value: "500+ (contractual)",
        status: "confirmed",
      },
      {
        metric: "Max session duration (Pay-As-You-Go)",
        value: "1 hour",
        status: "confirmed",
      },
      {
        metric: "Max session duration (Startup / Pro)",
        value: "24 hours",
        status: "confirmed",
      },
      {
        metric: "Ephemeral disk (Pay-As-You-Go)",
        value: "10 GiB",
        status: "confirmed",
      },
      {
        metric: "Per-sandbox vCPU / RAM maximums",
        value: "Subject to host profile; published at pilot onboarding",
        status: "confirmation_required",
      },
      {
        metric: "API requests per minute / burst rate limits",
        value: "Enforced at control plane; exact quotas published at GA",
        status: "confirmation_required",
      },
      {
        metric: "Snapshot count & retention limits",
        value: "Multi-day snapshots on Agency / Scale; exact quotas pending GA",
        status: "confirmation_required",
      },
      {
        metric: "Network egress & bandwidth limits",
        value: "Egress controlled per host policy; exact caps pending GA",
        status: "confirmation_required",
      },
    ],
  },

  demo: {
    terminalIsSimulated: true,
    showDemoBadge: true,
    benchmarksPublished: false,
    allowFakeTelemetry: false,
  },

  integrations: {
    pilotEndpointEnvVar: "PILOT_FORM_ENDPOINT",
    regionStatusEndpointEnvVar: "REGION_STATUS_ENDPOINT",
    apiBaseUrlEnvVar: "NEXT_PUBLIC_WISHELIER_API_BASE_URL",
    analyticsIdEnvVar: "NEXT_PUBLIC_ANALYTICS_ID",
  },
} as const;
