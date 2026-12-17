"use client";

import { useState, useId, useRef } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  PILOT_BUDGET_OPTIONS,
  PILOT_CONCURRENCY_OPTIONS,
  PILOT_ROLE_OPTIONS,
  PILOT_WORKLOAD_TYPES,
  validatePilotPayload,
  type PilotAccessPayload,
  type PilotFormField,
  type PilotValidationErrors,
} from "@/lib/validation";

interface SubmitResult {
  status: "idle" | "submitting" | "success" | "error";
  message?: string;
  code?: string;
}

export function PilotAccessForm({
  initialRegion = "DEL-NCR-01",
  initialWorkloadType = "",
  endpointConfiguredHint,
  compact = false,
}: {
  initialRegion?: "DEL-NCR-01" | "BOM-01";
  initialWorkloadType?: string;
  endpointConfiguredHint?: boolean;
  compact?: boolean;
}) {
  const idPrefix = useId();
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);

  const [values, setValues] = useState<PilotAccessPayload>({
    fullName: "",
    workEmail: "",
    companyOrProject: "",
    role: "",
    workloadType: initialWorkloadType,
    workloadDescription: "",
    expectedConcurrency: "",
    estimatedMonthlyBudgetInr: "",
    regionPreference: initialRegion,
    phoneNumber: "",
    interestedInLaunchCredits: true,
    privacyConsent: false,
    marketingCreditConsent: false,
    websiteHp: "",
  });

  const [touched, setTouched] = useState<Partial<Record<PilotFormField, boolean>>>(
    {}
  );
  const [errors, setErrors] = useState<PilotValidationErrors>({});
  const [submitResult, setSubmitResult] = useState<SubmitResult>({
    status: "idle",
  });

  function updateField<K extends keyof PilotAccessPayload>(
    field: K,
    value: PilotAccessPayload[K]
  ) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (field !== "websiteHp") {
      const formField = field as PilotFormField;
      if (errors[formField]) {
        const nextErrors = validatePilotPayload(next);
        setErrors((prev) => ({
          ...prev,
          [formField]: nextErrors[formField],
        }));
      }
    }
  }

  function handleBlur(field: PilotFormField) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validatePilotPayload(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitResult.status === "submitting") return;

    const validationErrors = validatePilotPayload(values);
    setErrors(validationErrors);

    const errorKeys = Object.keys(validationErrors) as PilotFormField[];
    if (errorKeys.length > 0) {
      const allTouched: Partial<Record<PilotFormField, boolean>> = {};
      for (const k of errorKeys) {
        allTouched[k] = true;
      }
      setTouched((prev) => ({ ...prev, ...allTouched }));
      setSubmitResult({
        status: "error",
        message: "Review the highlighted fields before submitting.",
      });
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setSubmitResult({ status: "submitting" });

    try {
      const targetEndpoint =
        process.env.NEXT_PUBLIC_PILOT_FORM_ENDPOINT?.trim() || "/api/pilot";
      const response = await fetch(targetEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      let body: { ok?: boolean; message?: string; code?: string } = {};
      try {
        body = (await response.json()) as typeof body;
      } catch {
        body = {};
      }

      if (!response.ok || !body.ok) {
        setSubmitResult({
          status: "error",
          code: body.code,
          message:
            body.message ||
            `Request could not be completed (HTTP ${response.status}). Please email ${siteConfig.brand.email} directly.`,
        });
        return;
      }

      setSubmitResult({
        status: "success",
        message:
          body.message ||
          "Pilot access request received. We will review your workload details and follow up by email.",
      });
    } catch {
      setSubmitResult({
        status: "error",
        message: `Network error while submitting request. Please check your connection or email ${siteConfig.brand.email} directly.`,
      });
    }
  }

  const inputBaseClass =
    "mt-1.5 w-full min-h-11 rounded border bg-[#09090B] px-3 py-2 text-base text-[#FAFAFA] placeholder:text-[#A1A1AA]/60 transition-colors duration-150 focus:border-[#52525B]";

  const fieldError = (field: PilotFormField) =>
    touched[field] && errors[field] ? errors[field] : undefined;

  if (submitResult.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded border border-[#22C55E]/40 bg-[#22C55E]/10 p-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]"
          />
          <div>
            <h3 className="text-base font-semibold text-[#FAFAFA]">
              Pilot Request Submitted
            </h3>
            <p className="mt-1.5 text-sm text-[#FAFAFA]/90">
              {submitResult.message}
            </p>
            <p className="mt-3 text-xs text-[#A1A1AA]">
              Full customer account onboarding later requires verified email,
              Indian mobile verification, and applicable account/KYC records.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const visibleErrorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${idPrefix}-heading`}
      className="space-y-5"
    >
      <div className="border-b border-[#27272A] pb-3">
        <h2
          id={`${idPrefix}-heading`}
          className="text-base font-semibold text-[#FAFAFA]"
        >
          Request Pilot Access
        </h2>
        <p className="mt-1 text-xs text-[#A1A1AA]">
          Initial pilot-interest intake. Separate from full customer account KYC
          (verified email, verified Indian mobile number, and billing validation).
          Requires a configured <code className="font-mono text-[#FAFAFA]">PILOT_FORM_ENDPOINT</code>; otherwise submission returns an error with direct email fallback.
        </p>
        {endpointConfiguredHint === false ? (
          <p className="mt-2 rounded border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-3 py-2 font-mono text-[11px] text-[#F59E0B]">
            Note: No external submission webhook (`PILOT_FORM_ENDPOINT`) is configured in this environment. Submitting will return an explicit server configuration notice instead of a fake confirmation; you can also email{" "}
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="underline underline-offset-2"
            >
              {siteConfig.brand.email}
            </a>
            .
          </p>
        ) : null}
      </div>

      {/* Error Summary */}
      {submitResult.status === "error" ? (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          aria-live="assertive"
          className="rounded border border-[#EF4444]/50 bg-[#EF4444]/10 p-4 text-xs text-[#FAFAFA]"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]"
            />
            <div className="space-y-1.5">
              <p className="font-semibold text-[#EF4444]">
                {visibleErrorCount > 0
                  ? `Please fix ${visibleErrorCount} validation issue(s)`
                  : "Submission Failed"}
              </p>
              <p className="text-[#FAFAFA]/90">{submitResult.message}</p>
              {submitResult.code === "ENDPOINT_NOT_CONFIGURED" ? (
                <p className="pt-1">
                  <a
                    href={`mailto:${siteConfig.brand.email}?subject=${encodeURIComponent(
                      `Wishelier Compute Pilot Request (${values.regionPreference})`
                    )}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] underline underline-offset-2"
                  >
                    <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Email {siteConfig.brand.email} directly</span>
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {/* Honeypot */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-hp`}>Leave this field blank</label>
        <input
          id={`${idPrefix}-hp`}
          name="websiteHp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.websiteHp}
          onChange={(e) => updateField("websiteHp", e.target.value)}
        />
      </div>

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label
            htmlFor={`${idPrefix}-fullName`}
            className="block text-xs font-medium text-[#FAFAFA]"
          >
            Full name <span className="text-[#F59E0B]">*</span>
          </label>
          <input
            id={`${idPrefix}-fullName`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            onBlur={() => handleBlur("fullName")}
            aria-invalid={Boolean(fieldError("fullName"))}
            aria-describedby={
              fieldError("fullName") ? `${idPrefix}-fullName-err` : undefined
            }
            placeholder="Ananya Sharma"
            className={`${inputBaseClass} ${
              fieldError("fullName") ? "border-[#EF4444]" : "border-[#27272A]"
            }`}
          />
          {fieldError("fullName") ? (
            <p
              id={`${idPrefix}-fullName-err`}
              className="mt-1 text-xs text-[#EF4444]"
            >
              {fieldError("fullName")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-workEmail`}
            className="block text-xs font-medium text-[#FAFAFA]"
          >
            Work email <span className="text-[#F59E0B]">*</span>
          </label>
          <input
            id={`${idPrefix}-workEmail`}
            name="workEmail"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={values.workEmail}
            onChange={(e) => updateField("workEmail", e.target.value)}
            onBlur={() => handleBlur("workEmail")}
            aria-invalid={Boolean(fieldError("workEmail"))}
            aria-describedby={
              fieldError("workEmail") ? `${idPrefix}-workEmail-err` : undefined
            }
            placeholder="ananya@company.in"
            className={`${inputBaseClass} ${
              fieldError("workEmail") ? "border-[#EF4444]" : "border-[#27272A]"
            }`}
          />
          {fieldError("workEmail") ? (
            <p
              id={`${idPrefix}-workEmail-err`}
              className="mt-1 text-xs text-[#EF4444]"
            >
              {fieldError("workEmail")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-company`}
            className="block text-xs font-medium text-[#FAFAFA]"
          >
            Company or project name <span className="text-[#F59E0B]">*</span>
          </label>
          <input
            id={`${idPrefix}-company`}
            name="companyOrProject"
            type="text"
            required
            autoComplete="organization"
            value={values.companyOrProject}
            onChange={(e) => updateField("companyOrProject", e.target.value)}
            onBlur={() => handleBlur("companyOrProject")}
            aria-invalid={Boolean(fieldError("companyOrProject"))}
            aria-describedby={
              fieldError("companyOrProject")
                ? `${idPrefix}-company-err`
                : undefined
            }
            placeholder="Acme AI Systems"
            className={`${inputBaseClass} ${
              fieldError("companyOrProject")
                ? "border-[#EF4444]"
                : "border-[#27272A]"
            }`}
          />
          {fieldError("companyOrProject") ? (
            <p
              id={`${idPrefix}-company-err`}
              className="mt-1 text-xs text-[#EF4444]"
            >
              {fieldError("companyOrProject")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-medium text-[#FAFAFA]"
          >
            Phone number{" "}
            <span className="font-normal text-[#A1A1AA]">
              (optional for initial interest)
            </span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phoneNumber"
            type="tel"
            autoComplete="tel"
            value={values.phoneNumber}
            onChange={(e) => updateField("phoneNumber", e.target.value)}
            onBlur={() => handleBlur("phoneNumber")}
            aria-invalid={Boolean(fieldError("phoneNumber"))}
            aria-describedby={
              fieldError("phoneNumber") ? `${idPrefix}-phone-err` : undefined
            }
            placeholder="+91 98XXXXXXXX"
            className={`${inputBaseClass} ${
              fieldError("phoneNumber") ? "border-[#EF4444]" : "border-[#27272A]"
            }`}
          />
          {fieldError("phoneNumber") ? (
            <p
              id={`${idPrefix}-phone-err`}
              className="mt-1 text-xs text-[#EF4444]"
            >
              {fieldError("phoneNumber")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-role`}
            className="block text-xs font-medium text-[#FAFAFA]"
          >
            Role <span className="text-[#F59E0B]">*</span>
          </label>
          <select
            id={`${idPrefix}-role`}
            name="role"
            required
            value={values.role}
            onChange={(e) => updateField("role", e.target.value)}
            onBlur={() => handleBlur("role")}
            aria-invalid={Boolean(fieldError("role"))}
            aria-describedby={
              fieldError("role") ? `${idPrefix}-role-err` : undefined
            }
            className={`${inputBaseClass} ${
              fieldError("role") ? "border-[#EF4444]" : "border-[#27272A]"
            }`}
          >
            <option value="">Select your role</option>
            {PILOT_ROLE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldError("role") ? (
            <p
              id={`${idPrefix}-role-err`}
              className="mt-1 text-xs text-[#EF4444]"
            >
              {fieldError("role")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-workloadType`}
            className="block text-xs font-medium text-[#FAFAFA]"
          >
            Workload type <span className="text-[#F59E0B]">*</span>
          </label>
          <select
            id={`${idPrefix}-workloadType`}
            name="workloadType"
            required
            value={values.workloadType}
            onChange={(e) => updateField("workloadType", e.target.value)}
            onBlur={() => handleBlur("workloadType")}
            aria-invalid={Boolean(fieldError("workloadType"))}
            aria-describedby={
              fieldError("workloadType")
                ? `${idPrefix}-workloadType-err`
                : undefined
            }
            className={`${inputBaseClass} ${
              fieldError("workloadType")
                ? "border-[#EF4444]"
                : "border-[#27272A]"
            }`}
          >
            <option value="">Select primary workload</option>
            {PILOT_WORKLOAD_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldError("workloadType") ? (
            <p
              id={`${idPrefix}-workloadType-err`}
              className="mt-1 text-xs text-[#EF4444]"
            >
              {fieldError("workloadType")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-concurrency`}
            className="block text-xs font-medium text-[#FAFAFA]"
          >
            Expected concurrency <span className="text-[#F59E0B]">*</span>
          </label>
          <select
            id={`${idPrefix}-concurrency`}
            name="expectedConcurrency"
            required
            value={values.expectedConcurrency}
            onChange={(e) => updateField("expectedConcurrency", e.target.value)}
            onBlur={() => handleBlur("expectedConcurrency")}
            aria-invalid={Boolean(fieldError("expectedConcurrency"))}
            aria-describedby={
              fieldError("expectedConcurrency")
                ? `${idPrefix}-concurrency-err`
                : undefined
            }
            className={`${inputBaseClass} ${
              fieldError("expectedConcurrency")
                ? "border-[#EF4444]"
                : "border-[#27272A]"
            }`}
          >
            <option value="">Select expected concurrency</option>
            {PILOT_CONCURRENCY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldError("expectedConcurrency") ? (
            <p
              id={`${idPrefix}-concurrency-err`}
              className="mt-1 text-xs text-[#EF4444]"
            >
              {fieldError("expectedConcurrency")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-budget`}
            className="block text-xs font-medium text-[#FAFAFA]"
          >
            Estimated monthly compute budget{" "}
            <span className="text-[#F59E0B]">*</span>
          </label>
          <select
            id={`${idPrefix}-budget`}
            name="estimatedMonthlyBudgetInr"
            required
            value={values.estimatedMonthlyBudgetInr}
            onChange={(e) =>
              updateField("estimatedMonthlyBudgetInr", e.target.value)
            }
            onBlur={() => handleBlur("estimatedMonthlyBudgetInr")}
            aria-invalid={Boolean(fieldError("estimatedMonthlyBudgetInr"))}
            aria-describedby={
              fieldError("estimatedMonthlyBudgetInr")
                ? `${idPrefix}-budget-err`
                : undefined
            }
            className={`${inputBaseClass} ${
              fieldError("estimatedMonthlyBudgetInr")
                ? "border-[#EF4444]"
                : "border-[#27272A]"
            }`}
          >
            <option value="">Select estimated monthly budget (INR)</option>
            {PILOT_BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldError("estimatedMonthlyBudgetInr") ? (
            <p
              id={`${idPrefix}-budget-err`}
              className="mt-1 text-xs text-[#EF4444]"
            >
              {fieldError("estimatedMonthlyBudgetInr")}
            </p>
          ) : null}
        </div>
      </div>

      {/* Region preference radio group */}
      <fieldset className="space-y-2">
        <legend className="text-xs font-medium text-[#FAFAFA]">
          Region preference <span className="text-[#F59E0B]">*</span>
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label
            className={`flex cursor-pointer items-start gap-3 rounded border p-3 transition-colors duration-150 ${
              values.regionPreference === "DEL-NCR-01"
                ? "border-[#F59E0B] bg-[#18181B]"
                : "border-[#27272A] bg-[#09090B]"
            }`}
          >
            <input
              type="radio"
              name="regionPreference"
              value="DEL-NCR-01"
              checked={values.regionPreference === "DEL-NCR-01"}
              onChange={() => updateField("regionPreference", "DEL-NCR-01")}
              className="mt-1 accent-[#F59E0B]"
            />
            <div>
              <div className="font-mono text-xs font-semibold text-[#FAFAFA]">
                DEL-NCR-01 · Delhi NCR{" "}
                <span className="text-[#22C55E]">(LIVE)</span>
              </div>
              <div className="mt-0.5 text-[11px] text-[#A1A1AA]">
                Primary launch region
              </div>
            </div>
          </label>

          <label
            className={`flex cursor-pointer items-start gap-3 rounded border p-3 transition-colors duration-150 ${
              values.regionPreference === "BOM-01"
                ? "border-[#F59E0B] bg-[#18181B]"
                : "border-[#27272A] bg-[#09090B]"
            }`}
          >
            <input
              type="radio"
              name="regionPreference"
              value="BOM-01"
              checked={values.regionPreference === "BOM-01"}
              onChange={() => updateField("regionPreference", "BOM-01")}
              className="mt-1 accent-[#F59E0B]"
            />
            <div>
              <div className="font-mono text-xs font-semibold text-[#FAFAFA]">
                BOM-01 · Mumbai{" "}
                <span className="text-[#F59E0B]">(ON REQUEST)</span>
              </div>
              <div className="mt-0.5 text-[11px] text-[#A1A1AA]">
                Provisioned on demand, subject to availability
              </div>
            </div>
          </label>
        </div>
        <p className="text-[11px] text-[#A1A1AA]">
          Bengaluru (`BLR-01`) is planned for Q2 2027 and is not currently bookable.
        </p>
      </fieldset>

      {/* Workload description */}
      <div>
        <label
          htmlFor={`${idPrefix}-description`}
          className="block text-xs font-medium text-[#FAFAFA]"
        >
          Workload description <span className="text-[#F59E0B]">*</span>
        </label>
        <p id={`${idPrefix}-desc-hint`} className="mt-0.5 text-[11px] text-[#A1A1AA]">
          Describe runtime languages, average session length, egress needs, or persistence requirements.
        </p>
        <textarea
          id={`${idPrefix}-description`}
          name="workloadDescription"
          required
          rows={3}
          value={values.workloadDescription}
          onChange={(e) => updateField("workloadDescription", e.target.value)}
          onBlur={() => handleBlur("workloadDescription")}
          aria-invalid={Boolean(fieldError("workloadDescription"))}
          aria-describedby={
            fieldError("workloadDescription")
              ? `${idPrefix}-desc-err ${idPrefix}-desc-hint`
              : `${idPrefix}-desc-hint`
          }
          placeholder="Running Python coding agents via LangGraph with 15-minute isolated sessions and pause/resume between human approvals..."
          className={`${inputBaseClass} min-h-24 resize-y ${
            fieldError("workloadDescription")
              ? "border-[#EF4444]"
              : "border-[#27272A]"
          }`}
        />
        {fieldError("workloadDescription") ? (
          <p
            id={`${idPrefix}-desc-err`}
            className="mt-1 text-xs text-[#EF4444]"
          >
            {fieldError("workloadDescription")}
          </p>
        ) : null}
      </div>

      {/* Separate consents & launch credit interest */}
      <div className="space-y-3 rounded border border-[#27272A] bg-[#09090B] p-4">
        <div className="flex items-start gap-2.5">
          <input
            id={`${idPrefix}-credits`}
            name="interestedInLaunchCredits"
            type="checkbox"
            checked={values.interestedInLaunchCredits}
            onChange={(e) =>
              updateField("interestedInLaunchCredits", e.target.checked)
            }
            className="mt-1 h-4 w-4 shrink-0 accent-[#F59E0B]"
          />
          <label
            htmlFor={`${idPrefix}-credits`}
            className="text-xs text-[#FAFAFA]"
          >
            Interested in 1:1 matched pilot compute credits (up to ₹2,000 on
            Pay-As-You-Go or up to ₹5,000 on Startup / Pro, subject to
            published eligibility terms).
          </label>
        </div>

        <div className="flex items-start gap-2.5">
          <input
            id={`${idPrefix}-privacy`}
            name="privacyConsent"
            type="checkbox"
            required
            checked={values.privacyConsent}
            onChange={(e) => updateField("privacyConsent", e.target.checked)}
            onBlur={() => handleBlur("privacyConsent")}
            aria-invalid={Boolean(fieldError("privacyConsent"))}
            aria-describedby={
              fieldError("privacyConsent")
                ? `${idPrefix}-privacy-err`
                : undefined
            }
            className="mt-1 h-4 w-4 shrink-0 accent-[#F59E0B]"
          />
          <div>
            <label
              htmlFor={`${idPrefix}-privacy`}
              className="text-xs text-[#FAFAFA]"
            >
              <span className="text-[#F59E0B]">*</span> I consent to Wishelier
              Compute processing the information submitted in this pilot access
              request in accordance with the{" "}
              <Link
                href="/legal/privacy"
                className="text-[#F59E0B] underline underline-offset-2 hover:text-[#FAFAFA]"
              >
                Privacy Policy
              </Link>
              .
            </label>
            {fieldError("privacyConsent") ? (
              <p
                id={`${idPrefix}-privacy-err`}
                className="mt-1 text-xs text-[#EF4444]"
              >
                {fieldError("privacyConsent")}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <input
            id={`${idPrefix}-marketing`}
            name="marketingCreditConsent"
            type="checkbox"
            checked={values.marketingCreditConsent}
            onChange={(e) =>
              updateField("marketingCreditConsent", e.target.checked)
            }
            className="mt-1 h-4 w-4 shrink-0 accent-[#F59E0B]"
          />
          <label
            htmlFor={`${idPrefix}-marketing`}
            className="text-xs text-[#A1A1AA]"
          >
            Optional: Send me product launch updates, region availability notices
            (BOM-01 / BLR-01), and promotional credit announcements.
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-[11px] text-[#A1A1AA]">
          Direct technical inquiries:{" "}
          <a
            href={`mailto:${siteConfig.brand.email}`}
            className="font-mono text-[#FAFAFA] underline underline-offset-2 hover:text-[#F59E0B]"
          >
            {siteConfig.brand.email}
          </a>
        </p>

        <button
          type="submit"
          disabled={submitResult.status === "submitting"}
          className="inline-flex min-h-11 items-center gap-2 rounded bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F59E0B]/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send aria-hidden="true" className="h-4 w-4" />
          <span>
            {submitResult.status === "submitting"
              ? "Submitting..."
              : "Submit Pilot Request"}
          </span>
        </button>
      </div>
    </form>
  );
}
