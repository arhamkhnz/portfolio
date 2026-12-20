"use client";

import { useEffect, useState } from "react";

import { Check } from "@keyline-icons/react/icons/check";
import { Copy } from "@keyline-icons/react/icons/copy";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
  }

  const Icon = status === "Copied" ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      title={status || label}
      className="relative grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-neutral-500 hover:bg-neutral-200/60 hover:text-neutral-800 focus-visible:outline-offset-2"
    >
      <Icon aria-hidden="true" className="size-4" />
      <span
        role="status"
        className="absolute right-0 bottom-full rounded-md bg-neutral-800 px-2 py-1 text-xs whitespace-nowrap text-white empty:hidden"
      >
        {status}
      </span>
    </button>
  );
}
