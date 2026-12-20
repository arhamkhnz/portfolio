import { ArrowLeft } from "@keyline-icons/react/icons/arrow-left";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PiecePreview, pieces } from "@/app/_components/demos/pieces";
import { site } from "@/config/metadata";

import { PlayfulTodolistDocs } from "../_components/playful-todolist-docs";
import { RadialIntroDocs } from "../_components/radial-intro-docs";
import { RadialMenuDocs } from "../_components/radial-menu-docs";

export function generateStaticParams() {
  return pieces.map(({ slug }) => ({ slug }));
}

async function getPiece(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return pieces.find((piece) => piece.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/things/[slug]">): Promise<Metadata> {
  const piece = await getPiece(params);
  const title = `${piece.title} | ${site.name}`;
  const url = `/things/${piece.slug}`;

  return {
    title,
    description: piece.description,
    alternates: { canonical: url },
    openGraph: { title, description: piece.description, url },
    twitter: { title, description: piece.description },
  };
}

export default async function ThingPage({ params }: PageProps<"/things/[slug]">) {
  const piece = await getPiece(params);

  return (
    <main className="mx-auto box-content flex max-w-142.5 flex-col gap-5 px-6 pt-10 pb-16 text-[15px] leading-6 text-neutral-800 sm:px-8 sm:pt-16">
      <header>
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-lg font-[450]">{piece.title}</h1>
          <Link
            href={`/#preview-${piece.slug}`}
            scroll={false}
            aria-label="Back to previews"
            className="relative -mr-2.5 flex h-7 shrink-0 items-center gap-1 rounded-md px-2.5 text-sm text-neutral-500 hover:text-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:after:absolute pointer-coarse:after:-inset-2"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back
          </Link>
        </div>
        <p className="text-pretty text-neutral-600">{piece.description}</p>
      </header>
      <div className="flex flex-col gap-4">
        <PiecePreview piece={piece} isDetail />
        {piece.details}
      </div>
      {piece.slug === "radial-menu" && <RadialMenuDocs />}
      {piece.slug === "playful-todolist" && <PlayfulTodolistDocs />}
      {piece.slug === "radial-intro" && <RadialIntroDocs />}
    </main>
  );
}
