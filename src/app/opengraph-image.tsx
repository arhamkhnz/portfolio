import { site } from "@/config/metadata";
import { createSocialImage } from "@/lib/metadata-images";

export const dynamic = "force-static";
export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialImage();
}
