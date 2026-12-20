import { CopyButton } from "./copy-button";

export function UsageExample({ example }: { example: string }) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-neutral-100">
      <div className="flex items-center justify-between border-b border-neutral-200/80 py-1 pr-2 pl-3.5">
        <span className="text-[13px] text-neutral-600">example.tsx</span>
        <CopyButton text={example} label="Copy usage example" />
      </div>
      <pre className="p-3.5 text-xs leading-5 wrap-anywhere whitespace-pre-wrap sm:text-[13px]">
        <code>{example}</code>
      </pre>
    </div>
  );
}
