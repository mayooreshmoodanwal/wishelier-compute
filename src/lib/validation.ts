export interface PilotAccessPayload {
  fullName: string;
  workEmail: string;
  companyOrProject: string;
  role: string;
  workloadType: string;
  workloadDescription: string;
  expectedConcurrency: string;
  estimatedMonthlyBudgetInr: string;
  regionPreference: "DEL-NCR-01" | "BOM-01";
  phoneNumber?: string;
  interestedInLaunchCredits: boolean;
  privacyConsent: boolean;
  marketingCreditConsent: boolean;
  websiteHp?: string; // Honeypot field for spam filtering
}

export type PilotFormField = keyof Omit<PilotAccessPayload, "websiteHp">;

export type PilotValidationErrors = Partial<Record<PilotFormField, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

export const PILOT_ROLE_OPTIONS = [
  "Software / AI Engineer",
  "Founder / CTO",
  "Platform / Infrastructure Lead",
  "Engineering Manager",
  "Security / Procurement",
  "Other",
] as const;

export const PILOT_WORKLOAD_TYPES = [
  "Coding / Autonomous AI Agents",
  "Untrusted User Code Execution",
  "Headless Browser / QA Automation",
  "LangGraph / MCP Agent Backend",
  "CI/CD & Ephemeral Build Runners",
  "Persistent Agent Sessions",
] as const;

export const PILOT_CONCURRENCY_OPTIONS = [
  "1 – 15 concurrent sandboxes (Pay-As-You-Go)",
  "16 – 100 concurrent sandboxes (Startup / Pro)",
  "100 – 500+ concurrent sandboxes (Agency / Scale)",
  "Custom dedicated / multi-node evaluation",
] as const;

export const PILOT_BUDGET_OPTIONS = [
  "Under ₹2,000 / month",
  "₹2,000 – ₹10,000 / month",
  "₹10,000 – ₹35,000 / month",
  "₹35,000+ / month (Agency / Scale)",
] as const;

export function validatePilotPayload(
  input: Partial<PilotAccessPayload>
): PilotValidationErrors {
  const errors: PilotValidationErrors = {};

  const fullName = (input.fullName ?? "").trim();
  if (fullName.length < 2) {
    errors.fullName = "Enter your full name (at least 2 characters).";
  } else if (fullName.length > 120) {
    errors.fullName = "Full name must be 120 characters or fewer.";
  }

  const workEmail = (input.workEmail ?? "").trim();
  if (!workEmail) {
    errors.workEmail = "Enter a valid work email address.";
  } else if (!EMAIL_REGEX.test(workEmail) || workEmail.length > 254) {
    errors.workEmail = "Enter a valid email format (e.g. name@company.in).";
  }

  const companyOrProject = (input.companyOrProject ?? "").trim();
  if (companyOrProject.length < 2) {
    errors.companyOrProject = "Enter your company, studio, or project name.";
  }

  const role = (input.role ?? "").trim();
  if (!role) {
    errors.role = "Select your role.";
  }

  const workloadType = (input.workloadType ?? "").trim();
  if (!workloadType) {
    errors.workloadType = "Select your primary workload type.";
  }

  const workloadDescription = (input.workloadDescription ?? "").trim();
  if (workloadDescription.length < 15) {
    errors.workloadDescription =
      "Describe your workload and isolation/latency requirements (at least 15 characters).";
  } else if (workloadDescription.length > 2000) {
    errors.workloadDescription =
      "Workload description must be 2,000 characters or fewer.";
  }

  const expectedConcurrency = (input.expectedConcurrency ?? "").trim();
  if (!expectedConcurrency) {
    errors.expectedConcurrency = "Select your expected concurrency tier.";
  }

  const estimatedMonthlyBudgetInr = (
    input.estimatedMonthlyBudgetInr ?? ""
  ).trim();
  if (!estimatedMonthlyBudgetInr) {
    errors.estimatedMonthlyBudgetInr =
      "Select an estimated monthly compute budget.";
  }

  if (
    input.regionPreference !== "DEL-NCR-01" &&
    input.regionPreference !== "BOM-01"
  ) {
    errors.regionPreference =
      "Select an available or on-request launch region (DEL-NCR-01 or BOM-01).";
  }

  const phoneNumber = (input.phoneNumber ?? "").trim();
  if (phoneNumber && !PHONE_REGEX.test(phoneNumber)) {
    errors.phoneNumber =
      "Enter a valid phone number with digits/country code, or leave blank.";
  }

  if (input.privacyConsent !== true) {
    errors.privacyConsent =
      "Consent to the Privacy Policy is required to process your pilot access request.";
  }

  return errors;
}

export function sanitizePilotPayload(
  input: PilotAccessPayload
): Omit<PilotAccessPayload, "websiteHp"> {
  return {
    fullName: input.fullName.trim(),
    workEmail: input.workEmail.trim().toLowerCase(),
    companyOrProject: input.companyOrProject.trim(),
    role: input.role.trim(),
    workloadType: input.workloadType.trim(),
    workloadDescription: input.workloadDescription.trim(),
    expectedConcurrency: input.expectedConcurrency.trim(),
    estimatedMonthlyBudgetInr: input.estimatedMonthlyBudgetInr.trim(),
    regionPreference: input.regionPreference,
    phoneNumber: input.phoneNumber?.trim() || undefined,
    interestedInLaunchCredits: Boolean(input.interestedInLaunchCredits),
    privacyConsent: Boolean(input.privacyConsent),
    marketingCreditConsent: Boolean(input.marketingCreditConsent),
  };
}
