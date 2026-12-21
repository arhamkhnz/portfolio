import { getComponentDocs } from "@/lib/component-docs";

import { createComponentImage } from "./image";

export { generateStaticParams } from "@/lib/component-docs";

export const dynamic = "force-static";

export async function GET(_request: Request, { params }: RouteContext<"/things/[slug]/preview.png">) {
  const { slug } = await params;
  const { title, description } = await getComponentDocs(slug);
  return createComponentImage(title, description);
}
