"use client";

import { useState } from "react";

import { Replay } from "@keyline-icons/react/icons/replay";

import { RadialIntro } from "@/components/ui/radial-intro";
import { radialIntroItems } from "@/content/things/examples/radial-intro";

export function RadialIntroDemo() {
  const [replay, setReplay] = useState(0);

  return (
    <div className="flex size-[min(20rem,100cqmin)] items-center justify-center">
      <RadialIntro key={replay} orbitItems={radialIntroItems} />
      <button
        type="button"
        aria-label="Replay animation"
        title="Replay animation"
        onClick={() => setReplay((value) => value + 1)}
        className="absolute top-3 right-3 z-10 grid size-7 cursor-pointer place-items-center rounded-md border border-neutral-200 bg-white/70 text-neutral-600 hover:bg-white hover:text-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:hidden pointer-coarse:after:absolute pointer-coarse:after:-inset-2"
      >
        <Replay aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
