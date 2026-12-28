import { readFile } from "node:fs/promises";
import { join } from "node:path";

import type { MDXContent } from "mdx/types";
import { notFound } from "next/navigation";
import type { RegistryItem } from "shadcn/schema";

import { type ComponentDemo, componentDemos } from "@/app/_components/demos/component-demos";

type ComponentDocsModule = {
  frontmatter: { title: string; description: string };
  default: MDXContent;
};

export function generateStaticParams() {
  return componentDemos.map(({ slug }) => ({ slug }));
}

export async function getComponentDocs(slug: string) {
  const demo = componentDemos.find((entry) => entry.slug === slug);
  if (!demo) notFound();

  const { frontmatter, default: Content }: ComponentDocsModule = await import(`@/content/things/${slug}.mdx`);
  if (!frontmatter?.title || !frontmatter.description) {
    throw new Error(`Missing title or description in ${slug}.mdx`);
  }

  return { demo, title: frontmatter.title, description: frontmatter.description, Content };
}

export async function getComponentFiles({ slug }: ComponentDemo) {
  const [registryJson, example] = await Promise.all([
    readFile(join(process.cwd(), "public/r", `${slug}.json`), "utf8"),
    readFile(join(process.cwd(), "src/content/things/examples", `${slug}.tsx`), "utf8"),
  ]);

  const { name, dependencies = [], registryDependencies = [], files }: RegistryItem = JSON.parse(registryJson);
  const file = files?.[0];
  if (!file?.content) {
    throw new Error(`Missing component source in public/r/${slug}.json`);
  }

  return {
    installation: { name, dependencies, registryDependencies, file: { path: file.path, content: file.content } },
    example: example.trimEnd(),
  };
}

export type ComponentFiles = Awaited<ReturnType<typeof getComponentFiles>>;
