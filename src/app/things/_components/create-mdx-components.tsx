import type { ReactNode } from "react";

import type { MDXComponents } from "mdx/types";

import { ComponentPreview } from "@/app/_components/component-preview";
import type { ComponentDemo } from "@/app/_components/demos/component-demos";
import type { ComponentFiles } from "@/lib/component-docs";

import { Credits } from "./credits";
import { DocsSection } from "./docs-section";
import { Installation } from "./installation";
import { Usage } from "./usage";

export function createMdxComponents(demo: ComponentDemo, { installation, example }: ComponentFiles) {
  return {
    Section: DocsSection,
    Credits,
    ComponentPreview: () => (
      <div className="flex flex-col gap-4">
        <ComponentPreview demo={demo} />
        {demo.Instructions && <demo.Instructions />}
      </div>
    ),
    Installation: () => <Installation {...installation} />,
    Usage: ({ children }: { children: ReactNode }) => (
      <Usage sourcePath={installation.file.path} example={example}>
        {children}
      </Usage>
    ),
  } satisfies MDXComponents;
}
