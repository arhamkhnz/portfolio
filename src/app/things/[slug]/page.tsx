import { ArrowLeft } from "@keyline-icons/react/icons/arrow-left";
import type { Metadata } from "next";
import Link from "next/link";

import { componentDemos } from "@/app/_components/demos/component-demos";
import { site } from "@/config/metadata";
import { getComponentDocs, getComponentFiles } from "@/lib/component-docs";

import { createMdxComponents } from "../_components/create-mdx-components";

export function generateStaticParams() {
  return componentDemos.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/things/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { title: name, description } = await getComponentDocs(slug);
  const title = `${name} | ${site.name}`;
  const url = `/things/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
    twitter: { title, description },
  };
}

export default async function ComponentDocsPage({ params }: PageProps<"/things/[slug]">) {
  const { slug } = await params;
  const { demo, title, description, Content } = await getComponentDocs(slug);
  const files = await getComponentFiles(demo);
  const components = createMdxComponents(demo, files);

  return (
    <main className="mx-auto box-content flex max-w-142.5 flex-col gap-5 px-6 pt-10 pb-16 text-[15px] leading-6 text-neutral-800 sm:px-8 sm:pt-16">
      <header>
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-lg font-[450]">{title}</h1>
          <Link
            href={`/#preview-${slug}`}
            scroll={false}
            aria-label="Back to previews"
            className="relative -mr-2.5 flex h-7 shrink-0 items-center gap-1 rounded-md px-2.5 text-sm text-neutral-500 hover:text-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:after:absolute pointer-coarse:after:-inset-2"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back
          </Link>
        </div>
        <p className="text-pretty text-neutral-600">{description}</p>
      </header>
      <div className="flex min-w-0 flex-col gap-8">
        <Content components={components} />
      </div>
    </main>
  );
}
