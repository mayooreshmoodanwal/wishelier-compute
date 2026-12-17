"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { usePilotDialog } from "@/components/PilotDialogContext";

export function Header() {
  const pathname = usePathname();
  const { openPilotDialog } = usePilotDialog();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenForPath(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#FAFAFA]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0 text-[#F59E0B]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <rect x="7.5" y="7.5" width="9" height="9" />
              <path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21" />
            </svg>
            <span className="font-mono tracking-tight">
              {siteConfig.brand.name}
            </span>
          </Link>
          <span className="hidden rounded border border-[#22C55E]/40 bg-[#22C55E]/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#22C55E] xl:inline-flex items-center gap-1">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
            DEL-NCR-01 LIVE
          </span>
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {siteConfig.navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-flex min-h-9 items-center px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                      isActive
                        ? "text-[#FAFAFA] after:absolute after:inset-x-2.5 after:bottom-0 after:border-b-2 after:border-[#F59E0B]"
                        : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={`mailto:${siteConfig.brand.email}`}
            aria-label={`Email ${siteConfig.brand.email}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#27272A] bg-[#111114] text-[#A1A1AA] transition-colors duration-150 hover:border-[#52525B] hover:text-[#FAFAFA]"
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => openPilotDialog({ region: "DEL-NCR-01" })}
            className="hidden min-h-9 items-center rounded bg-[#F59E0B] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F59E0B]/90 sm:inline-flex"
          >
            Request Access
          </button>

          <button
            type="button"
            onClick={() =>
              setOpenForPath((current) =>
                current === pathname ? null : pathname
              )
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#27272A] bg-[#111114] text-[#FAFAFA] transition-colors duration-150 hover:border-[#52525B] lg:hidden"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-panel"
          className="border-t border-[#27272A] bg-[#111114] px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile primary">
            <ul className="space-y-1">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between rounded border px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? "border-[#F59E0B] bg-[#18181B] text-[#FAFAFA]"
                          : "border-transparent text-[#A1A1AA] hover:border-[#27272A] hover:text-[#FAFAFA]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="font-mono text-[10px] uppercase text-[#F59E0B]">
                          Active
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-4 border-t border-[#27272A] pt-4">
            <button
              type="button"
              onClick={() => {
                setOpenForPath(null);
                openPilotDialog({ region: "DEL-NCR-01" });
              }}
              className="w-full rounded bg-[#F59E0B] px-4 py-2.5 font-mono text-xs font-semibold text-[#09090B]"
            >
              Request Pilot Access
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
