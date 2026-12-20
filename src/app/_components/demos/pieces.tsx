import { ViewTransition } from "react";

import { PlayfulTodolist } from "@/components/ui/playful-todolist";

import { RadialIntroDemo } from "./radial-intro-demo";
import { RadialMenuDemo } from "./radial-menu-demo";

function Shortcut({ keys, action }: { keys: string[]; action: string }) {
  return (
    <li className="flex items-center gap-1.5">
      {keys.map((key) => (
        <kbd
          key={key}
          className="grid h-5 min-w-5 place-items-center rounded border border-neutral-200 bg-white px-1 font-sans text-xs text-neutral-600"
        >
          {key}
        </kbd>
      ))}
      {action}
    </li>
  );
}

export const pieces = [
  {
    slug: "radial-intro",
    title: "Radial Intro",
    description: "Images fan out into a circle and stay upright as they spin.",
    Preview: RadialIntroDemo,
    details: null,
  },
  {
    slug: "playful-todolist",
    title: "Playful Todo List",
    description: "Check off a task to draw a wavy line through it.",
    Preview: function PlayfulTodolistDemo() {
      // The list already includes the same padding as the preview frame.
      return (
        <div className="-m-6">
          <PlayfulTodolist />
        </div>
      );
    },
    details: null,
  },
  {
    slug: "radial-menu",
    title: "Radial Menu",
    description: "A circular menu with six actions. Right-click or long-press to open it.",
    Preview: RadialMenuDemo,
    details: (
      <div className="flex flex-col gap-3 text-sm text-neutral-500">
        <ul aria-label="Keyboard shortcuts" className="flex flex-wrap gap-x-5 gap-y-2 pointer-coarse:hidden">
          <Shortcut keys={["↑", "↓"]} action="Navigate" />
          <Shortcut keys={["Enter"]} action="Select" />
          <Shortcut keys={["Esc"]} action="Close" />
        </ul>
        <p className="hidden pointer-coarse:block">Tap an action to select it. Tap outside to close.</p>
        <p>Your files and clipboard stay untouched.</p>
      </div>
    ),
  },
];

export function PiecePreview({ piece, isDetail = false }: { piece: (typeof pieces)[number]; isDetail?: boolean }) {
  return (
    <ViewTransition name={`preview-${piece.slug}`} share="preview" default="none">
      <div className="@container-size relative grid aspect-square max-h-104 w-full place-items-center rounded-lg border border-neutral-200 bg-neutral-100 p-6">
        <ViewTransition name={`demo-${piece.slug}`} share="preview" default="none">
          <div className="min-w-0 max-w-full">
            <piece.Preview isDetail={isDetail} />
          </div>
        </ViewTransition>
      </div>
    </ViewTransition>
  );
}
