"use client";

import { Copy, Scissors, ClipboardPaste, Trash2, Star, Pin } from "lucide-react";

import { RadialMenu } from "@/components/ui/radial-menu";

const MENU_ITEMS = [
  { id: 1, label: "Copy", icon: Copy },
  { id: 2, label: "Cut", icon: Scissors },
  { id: 3, label: "Paste", icon: ClipboardPaste },
  { id: 4, label: "Favorite", icon: Star },
  { id: 5, label: "Pin", icon: Pin },
  { id: 6, label: "Delete", icon: Trash2 },
];

export const RadialMenuDemo = () => (
  <RadialMenu
    menuItems={MENU_ITEMS}
    onSelect={(item) => {
      console.log(item);
      // run your action here
    }}
  >
    <div className="flex size-[min(20rem,100cqmin)] items-center justify-center rounded-lg border-2 border-dashed border-neutral-200 text-center text-sm text-neutral-500 in-data-popup-open:text-transparent">
      <span className="pointer-coarse:hidden">Right-click to open</span>
      <span className="hidden pointer-coarse:block">Long-press to open</span>
    </div>
  </RadialMenu>
);
