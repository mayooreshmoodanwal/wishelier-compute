"use cache";

import { cacheLife } from "next/cache";
import { siteConfig } from "@/config/site";

export async function CopyrightYear() {
  cacheLife("days");
  const currentYear = new Date().getFullYear();
  const displayYear = Math.max(currentYear, siteConfig.brand.copyrightStartYear);
  return <span>{displayYear}</span>;
}
