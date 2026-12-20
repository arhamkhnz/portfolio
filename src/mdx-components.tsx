import type { ComponentPropsWithoutRef } from "react";

import type { MDXComponents } from "mdx/types";

const components = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => <h2 className="font-[450]" {...props} />,
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] leading-5" {...props} />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      scope="col"
      className="px-2 pb-2 font-normal text-neutral-500 first:pl-0 last:pr-0 last:text-right"
      {...props}
    />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td
      className="border-t border-neutral-200 px-2 py-2 font-mono text-neutral-600 first:pl-0 first:text-neutral-800 last:pr-0 last:text-right last:font-sans"
      {...props}
    />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a
      target="_blank"
      rel="noopener"
      className="underline decoration-neutral-300 underline-offset-4 hover:text-neutral-800"
      {...props}
    />
  ),
} satisfies MDXComponents;

export function useMDXComponents() {
  return components;
}
