import type { ReactNode } from "react";

import { ArrowUpRight } from "@keyline-icons/react/icons/arrow-up-right";

import { socialLinks } from "@/config/social-links";

import { CodeBlock } from "./code-block";
import { DocsSection } from "./docs-section";

type UsageProps = {
  sourcePath: string;
  example: string;
  children: ReactNode;
};

export function Usage({ sourcePath, example, children }: UsageProps) {
  return (
    <DocsSection>
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-[450]">Usage</h2>
        <a
          href={`${socialLinks.github}/portfolio/blob/main/${sourcePath}`}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 rounded-sm text-sm text-neutral-500 hover:text-neutral-800 focus-visible:outline-offset-2"
        >
          View on GitHub
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      </div>
      {children}
      <CodeBlock code={example} />
    </DocsSection>
  );
}
