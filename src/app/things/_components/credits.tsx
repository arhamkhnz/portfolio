import type { ReactNode } from "react";

export function Credits({ children }: { children: ReactNode }) {
  return (
    <footer className="border-t border-neutral-200 pt-4 text-sm text-pretty text-neutral-500">
      <h2 className="sr-only">Credits</h2>
      {children}
    </footer>
  );
}
