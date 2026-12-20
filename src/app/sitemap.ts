import type { MetadataRoute } from "next";

import { componentDemos } from "@/app/_components/demos/component-demos";
import { site } from "@/config/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", site.url).href },
    ...componentDemos.map(({ slug }) => ({ url: new URL(`/things/${slug}`, site.url).href })),
  ];
}
