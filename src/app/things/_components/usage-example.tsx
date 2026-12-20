import type { ReactNode } from "react";

import { ArrowUpRight } from "@keyline-icons/react/icons/arrow-up-right";

import { socialLinks } from "@/config/social-links";

import { CopyButton } from "./copy-button";

type UsageExampleProps = {
  example: string;
  sourcePath: string;
  children: ReactNode;
};

export function UsageExample({ example, sourcePath, children }: UsageExampleProps) {
  return (
    <section className="flex flex-col gap-3">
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
      <p className="text-sm text-pretty text-neutral-600">{children}</p>
      <div className="rounded-lg border border-neutral-200 bg-neutral-100">
        <div className="flex items-center justify-between border-b border-neutral-200/80 py-1 pr-2 pl-3.5">
          <span className="text-[13px] text-neutral-600">example.tsx</span>
          <CopyButton text={example} label="Copy usage example" />
        </div>
        <pre className="p-3.5 text-xs leading-5 wrap-anywhere whitespace-pre-wrap sm:text-[13px]">
          <code>{example}</code>
        </pre>
      </div>
    </section>
  );
}
