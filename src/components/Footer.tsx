import Link from "next/link";
import { siteConfig } from "@/config/site";
import { CopyrightYear } from "@/components/CopyrightYear";

export function Footer() {
  return (
    <footer className="border-t border-[#27272A] bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Group 1: Company */}
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
              Company
            </p>
            <div className="space-y-1.5 text-xs text-[#A1A1AA]">
              <p className="font-semibold text-[#FAFAFA]">
                {siteConfig.brand.name}
              </p>
              <p>{siteConfig.brand.tagline}</p>
              <p className="font-mono text-[11px] text-[#A1A1AA]">
                {siteConfig.brand.location}
              </p>
              <p className="font-mono text-[11px] text-[#A1A1AA]">
                Founder: {siteConfig.brand.founder}
              </p>
            </div>
          </div>

          {/* Group 2: Platform */}
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
              Platform
            </p>
            <ul className="space-y-2 text-xs text-[#A1A1AA]">
              <li>
                <Link href="/architecture" className="hover:text-[#FAFAFA]">
                  Architecture
                </Link>
              </li>
              <li>
                <Link href="/developers" className="hover:text-[#FAFAFA]">
                  Developers
                </Link>
              </li>
              <li>
                <Link href="/benchmarks" className="hover:text-[#FAFAFA]">
                  Benchmarks
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#FAFAFA]">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/regions" className="hover:text-[#FAFAFA]">
                  Regions
                </Link>
              </li>
              <li>
                <Link href="/status" className="hover:text-[#FAFAFA]">
                  Status
                </Link>
              </li>
            </ul>
          </div>

          {/* Group 3: Security and Legal */}
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
              Security and Legal
            </p>
            <ul className="space-y-2 text-xs text-[#A1A1AA]">
              <li>
                <Link href="/security" className="hover:text-[#FAFAFA]">
                  Security
                </Link>
              </li>
              <li>
                <Link href="/compliance" className="hover:text-[#FAFAFA]">
                  Compliance
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/security-residency"
                  className="hover:text-[#FAFAFA]"
                >
                  Data Residency
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="hover:text-[#FAFAFA]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-[#FAFAFA]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal/aup" className="hover:text-[#FAFAFA]">
                  Acceptable Use Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/sla" className="hover:text-[#FAFAFA]">
                  Service Level Agreement
                </Link>
              </li>
              <li>
                <Link href="/legal/billing" className="hover:text-[#FAFAFA]">
                  Billing Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Group 4: Contact */}
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
              Contact
            </p>
            <div className="space-y-2 text-xs text-[#A1A1AA]">
              <p>
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="font-mono text-[#FAFAFA] underline underline-offset-2 hover:text-[#F59E0B]"
                >
                  {siteConfig.brand.email}
                </a>
              </p>
              {siteConfig.brand.securityAliasConfigured ? (
                <p>
                  <a
                    href={`mailto:${siteConfig.brand.securityEmail}`}
                    className="font-mono text-[#FAFAFA] underline underline-offset-2 hover:text-[#F59E0B]"
                  >
                    {siteConfig.brand.securityEmail}
                  </a>
                </p>
              ) : (
                <p className="font-mono text-[11px] text-[#A1A1AA]">
                  Security reports: use{" "}
                  <a
                    href={`mailto:${siteConfig.brand.email}`}
                    className="text-[#FAFAFA] underline underline-offset-2"
                  >
                    {siteConfig.brand.email}
                  </a>{" "}
                  ({siteConfig.brand.securityEmail} alias pending configuration)
                </p>
              )}
              <p>{siteConfig.brand.location}</p>
              <p className="pt-1 font-mono text-[11px] text-[#A1A1AA]">
                SAC {siteConfig.pricing.gst.sacCode} · GST {siteConfig.pricing.gst.percentage}% charged separately
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#27272A] pt-6 text-xs text-[#A1A1AA]">
          <p>
            © <CopyrightYear /> {siteConfig.brand.shortName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <Link href="/legal" className="hover:text-[#FAFAFA]">
              Legal Drafts & Pre-Launch Checklist
            </Link>
            <span>DEL-NCR-01 Live · BOM-01 On Request · BLR-01 Planned Q2 2027</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
