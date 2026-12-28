"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

import { Spring, SpringProvider } from "@/components/ui/spring";
import { SpringLogo } from "@/content/things/examples/spring";

export function SpringDemo() {
  const [anchor, setAnchor] = useState<HTMLDivElement | null>(null);

  return (
    <SpringProvider>
      {/* The carousel's backdrop filter would offset the viewport-sized spring. */}
      {anchor && createPortal(<Spring className="z-10 text-neutral-500" />, anchor.ownerDocument.body)}
      <div ref={setAnchor} onPointerDown={(event) => event.stopPropagation()}>
        <SpringLogo />
      </div>
    </SpringProvider>
  );
}
