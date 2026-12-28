"use client";

import { BookOpen, Clapperboard, Coffee, Pizza, Trees } from "lucide-react";

import { PinList } from "@/components/ui/pin-list";

const PLACES = [
  { id: 1, name: "Coffee Shop", info: "400 m away", icon: Coffee, pinned: true },
  { id: 2, name: "Bookstore", info: "1.2 km away", icon: BookOpen, pinned: true },
  { id: 3, name: "City Park", info: "2.4 km away", icon: Trees, pinned: false },
  { id: 4, name: "Pizza Place", info: "3.1 km away", icon: Pizza, pinned: false },
  { id: 5, name: "Cinema", info: "4.5 km away", icon: Clapperboard, pinned: false },
];

export function Example() {
  return <PinList items={PLACES} unpinnedLabel="All Places" />;
}
