import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function getCanonicalSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      return new URL(configured);
    } catch {
      return new URL(siteConfig.brand.website);
    }
  }
  return new URL(siteConfig.brand.website);
}

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const siteUrl = getCanonicalSiteUrl();
  const canonicalUrl = new URL(path, siteUrl).toString();
  const fullTitle =
    path === "/" ? title : `${title} | ${siteConfig.brand.name}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.brand.name,
      title: fullTitle,
      description,
      url: canonicalUrl,
      locale: "en_IN",
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
