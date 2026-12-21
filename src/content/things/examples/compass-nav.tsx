"use client";

import { Bookmark, LayoutGrid, User } from "lucide-react";

import { CompassNav } from "@/components/ui/compass-nav";

const ITEMS = [
  { id: 1, icon: LayoutGrid, label: "Projects", angle: 0 },
  { id: 2, icon: Bookmark, label: "Bookmarks", angle: -115 },
  { id: 3, icon: User, label: "About", angle: 115 },
];

export function Example() {
  return <CompassNav items={ITEMS} defaultActiveId={1} />;
}
