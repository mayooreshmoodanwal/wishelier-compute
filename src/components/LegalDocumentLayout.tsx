import Link from "next/link";
import { AlertTriangle, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";

export interface LegalSection {
  title: string;
  content: string[];
  reviewNote?: string;
}

export function LegalDocumentLayout({
  title,
  subtitle,
  sections,
  currentPath,
}: {
  title: string;
  subtitle: string;
  sections: LegalSection[];
  currentPath: string;
}) {
  const legalLinks = [
    { label: "Legal Index & Checklist", href: "/legal" },
    { label: "Privacy Policy", href: "/legal/privacy" },
    { label: "Terms of Service", href: "/legal/terms" },
    { label: "Acceptable Use Policy", href: "/legal/aup" },
    { label: "Security & Data Residency", href: "/legal/security-residency" },
    { label: "Service Level Agreement", href: "/legal/sla" },
    { label: "Billing & Refund Policy", href: "/legal/billing" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <nav
            aria-label="Legal and policy navigation"
            className="sticky top-20 rounded border border-[#27272A] bg-[#111114] p-4"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
              Policies & Drafts
            </p>
            <ul className="mt-3 space-y-1 text-xs">
              {legalLinks.map((item) => {
                const active = currentPath === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded border px-3 py-2 transition-colors duration-150 ${
                        active
                          ? "border-[#F59E0B] bg-[#18181B] font-medium text-[#FAFAFA]"
                          : "border-transparent text-[#A1A1AA] hover:border-[#27272A] hover:text-[#FAFAFA]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Policy Content */}
        <div className="space-y-8 lg:col-span-9">
          <header className="space-y-4 border-b border-[#27272A] pb-6">
            <div className="inline-flex items-center gap-2 rounded border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2.5 py-1 font-mono text-[11px] text-[#F59E0B]">
              <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
              <span>
                WORKING FIRST DRAFT · PENDING LEGAL & TAX REVIEW BEFORE COMMERCIAL GA
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
              {title}
            </h1>
            <p className="text-sm text-[#A1A1AA]">{subtitle}</p>

            <div className="rounded border border-[#27272A] bg-[#111114] p-3 font-mono text-[11px] text-[#A1A1AA]">
              Entity: {siteConfig.brand.legalEntityPlaceholder} · Location:{" "}
              {siteConfig.brand.registeredAddressPlaceholder} · Contact:{" "}
              {siteConfig.brand.email} · GSTIN: [Pending verified registration]
            </div>
          </header>

          <div className="space-y-6">
            {sections.map((section, idx) => (
              <section
                key={section.title}
                className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-semibold text-[#FAFAFA]">
                    {idx + 1}. {section.title}
                  </h2>
                  {section.reviewNote ? (
                    <span className="inline-flex items-center gap-1 rounded border border-[#F59E0B]/40 bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-[#F59E0B]">
                      <FileText aria-hidden="true" className="h-3 w-3" />
                      Legal Review Required
                    </span>
                  ) : null}
                </div>

                <div className="space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
                  {section.content.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {section.reviewNote ? (
                  <p className="border-t border-[#27272A] pt-2.5 font-mono text-[11px] text-[#F59E0B]">
                    Review Note: {section.reviewNote}
                  </p>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
