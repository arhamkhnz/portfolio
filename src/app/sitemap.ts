import type { MetadataRoute } from "next";

import { pieces } from "@/app/_components/demos/pieces";
import { site } from "@/config/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", site.url).href },
    ...pieces.map(({ slug }) => ({ url: new URL(`/things/${slug}`, site.url).href })),
  ];
}
