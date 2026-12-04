import type { MetadataRoute } from "next";

import { site } from "@/config/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL("/", site.url).href }];
}
