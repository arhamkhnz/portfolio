"use client";

import { Example } from "@/content/things/examples/spring";

export function SpringDemo() {
  return (
    <div onPointerDown={(event) => event.stopPropagation()}>
      <Example />
    </div>
  );
}
