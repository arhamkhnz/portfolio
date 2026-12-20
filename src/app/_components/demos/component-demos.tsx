import type { ComponentType } from "react";

import { PlayfulTodolist } from "@/components/ui/playful-todolist";

import { RadialIntroDemo } from "./radial-intro-demo";
import { RadialMenuDemo } from "./radial-menu-demo";
import { RadialMenuInstructions } from "./radial-menu-instructions";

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
];
