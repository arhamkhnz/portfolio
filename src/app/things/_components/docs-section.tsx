import type { ReactNode } from "react";

export function DocsSection({ children }: { children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 [&>p]:text-sm [&>p]:text-pretty [&>p]:text-neutral-600">{children}</section>
  );
}
