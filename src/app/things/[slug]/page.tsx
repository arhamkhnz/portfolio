import type { Metadata } from "next";

import { BackToPreviews } from "@/app/_components/component-carousel";
import { site, siteMetadata, socialImageSize } from "@/config/metadata";
import { getComponentDocs, getComponentFiles } from "@/lib/component-docs";

import { createMdxComponents } from "../_components/create-mdx-components";

export { generateStaticParams } from "@/lib/component-docs";

export async function generateMetadata({ params }: PageProps<"/things/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { title: name, description } = await getComponentDocs(slug);
  const title = `${name} | ${site.name}`;
  const url = `/things/${slug}`;
  const images = [{ url: `${url}/preview.png`, alt: `${name} by ${site.name}. ${description}`, ...socialImageSize }];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...siteMetadata.openGraph, title, description, url, images },
    twitter: { ...siteMetadata.twitter, title, description, images },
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
          <BackToPreviews slug={slug} />
        </div>
        <p className="text-pretty text-neutral-600">{description}</p>
      </header>
      <div className="flex min-w-0 flex-col gap-8">
        <Content components={components} />
      </div>
    </main>
  );
}
