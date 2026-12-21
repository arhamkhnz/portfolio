import { site, socialImageSize } from "@/config/metadata";
import { createSocialImage } from "@/lib/metadata-images";

export const dynamic = "force-static";
export const alt = site.socialImageAlt;
export const size = socialImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialImage();
}
