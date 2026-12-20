"use client";

import { Copy, Pin } from "lucide-react";

import { RadialMenu } from "@/components/ui/radial-menu";

const items = [
  { id: 1, label: "Copy", icon: Copy },
  { id: 2, label: "Pin", icon: Pin },
];

export function Example() {
  return (
    <RadialMenu
      menuItems={items}
      onSelect={(item) => {
        console.log(item.label);
      }}
    >
      <div className="p-12">Right-click or long-press here</div>
    </RadialMenu>
  );
}
