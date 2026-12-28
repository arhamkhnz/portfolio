"use client";

import { BookOpen, Clapperboard, Coffee, Pizza, Trees } from "lucide-react";

import { PinList } from "@/components/ui/pin-list";

const PLACES = [
  { id: 1, name: "Morning Brew", info: "Coffee shop · 0.4 km", icon: Coffee, pinned: true },
  { id: 2, name: "Paper Trail", info: "Bookstore · 1.2 km", icon: BookOpen, pinned: true },
  { id: 3, name: "Central Park", info: "Garden · 2.4 km", icon: Trees, pinned: false },
  { id: 4, name: "Slice House", info: "Pizzeria · 3.1 km", icon: Pizza, pinned: false },
  { id: 5, name: "The Grand", info: "Cinema · 4.5 km", icon: Clapperboard, pinned: false },
];

export function Example() {
  return <PinList items={PLACES} unpinnedLabel="All Places" />;
}
