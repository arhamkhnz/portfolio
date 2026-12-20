import { ViewTransition } from "react";

import { getComponentDocs } from "@/lib/component-docs";

import { type ComponentDemo, componentDemos } from "./demos/component-demos";

export function ComponentPreview({ demo }: { demo: ComponentDemo }) {
  const { slug, Demo } = demo;

  return (
    <ViewTransition name={`preview-${slug}`} share="preview" default="none">
      <div className="@container-size relative grid aspect-square max-h-104 w-full place-items-center rounded-lg border border-neutral-200 bg-neutral-100 p-6">
        <ViewTransition name={`demo-${slug}`} share="preview" default="none">
          <div className="min-w-0 max-w-full">
            <Demo />
          </div>
        </ViewTransition>
      </div>
    </ViewTransition>
  );
}

export function getComponentPreviews() {
  return Promise.all(
    componentDemos.map(async (demo) => {
      const { title } = await getComponentDocs(demo.slug);
      return { slug: demo.slug, title, preview: <ComponentPreview demo={demo} /> };
    }),
  );
}
