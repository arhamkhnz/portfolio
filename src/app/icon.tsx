import { createIconImage } from "@/lib/metadata-images";

export const dynamic = "force-static";

export function generateImageMetadata() {
  return [16, 32, 48, 128, 192, 512].map((size) => ({
    id: String(size),
    size: { width: size, height: size },
    contentType: "image/png",
  }));
}

export default async function Icon({ id }: { id: Promise<string> }) {
  return createIconImage(Number(await id));
}
