import type { ComponentType } from "react";

import { PlayfulTodolist } from "@/components/ui/playful-todolist";
import { Example as CompassNavExample } from "@/content/things/examples/compass-nav";
import { Example as GlideExample } from "@/content/things/examples/glide";
import { Example as PinListExample } from "@/content/things/examples/pin-list";

import { RadialIntroDemo } from "./radial-intro-demo";
import { RadialMenuDemo } from "./radial-menu-demo";
import { RadialMenuInstructions } from "./radial-menu-instructions";
import { SpringDemo } from "./spring-demo";

export type ComponentDemo = {
  slug: string;
  Demo: ComponentType;
  Instructions?: ComponentType;
};

function PlayfulTodolistDemo() {
  // The list already includes the same padding as the preview frame.
  return (
    <div className="-m-6">
      <PlayfulTodolist />
    </div>
  );
}

function CompassNavDemo() {
  return (
    <div className="max-w-[calc(100cqw-4rem)]">
      <CompassNavExample />
    </div>
  );
}

function PinListDemo() {
  // Keep all five rows visible on smaller cards, even when every item is unpinned.
  return (
    <div className="flex size-[100cqmin] items-center justify-center">
      <div className="shrink-0 zoom-[0.65] @min-[15.5rem]:zoom-[0.73] @min-[17.5rem]:zoom-[0.82] @min-[19.5rem]:zoom-[0.9] @min-[21rem]:zoom-[1]">
        <PinListExample />
      </div>
    </div>
  );
}

function GlideDemo() {
  return (
    <div className="flex justify-center @max-3xs:zoom-[0.85]">
      <GlideExample />
    </div>
  );
}

export const componentDemos: ComponentDemo[] = [
  {
    slug: "radial-intro",
    Demo: RadialIntroDemo,
  },
  {
    slug: "playful-todolist",
    Demo: PlayfulTodolistDemo,
  },
  {
    slug: "radial-menu",
    Demo: RadialMenuDemo,
    Instructions: RadialMenuInstructions,
  },
  {
    slug: "compass-nav",
    Demo: CompassNavDemo,
  },
  {
    slug: "pin-list",
    Demo: PinListDemo,
  },
  {
    slug: "glide",
    Demo: GlideDemo,
  },
  {
    slug: "spring",
    Demo: SpringDemo,
  },
];
