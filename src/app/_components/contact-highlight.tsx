import type { ReactNode } from "react";

export default function ContactHighlight({ children }: { children: ReactNode }) {
  return (
    <div id="contact" tabIndex={-1} className="relative flex scroll-mb-16 flex-col gap-4 outline-none">
      <svg
        aria-hidden="true"
        viewBox="0 0 600 160"
        preserveAspectRatio="none"
        strokeWidth="2.25"
        strokeLinecap="round"
        className="pointer-events-none absolute -top-4 -left-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)] fill-none stroke-[#4355ee] md:-left-14 md:w-[calc(100%+7rem)]"
      >
        <path
          d="M390 10 C303 6 171 3 65 11 C21 14 5 26 4 66 C2 112 10 136 56 144 C152 162 389 153 515 146 C578 142 598 126 596 73 C594 21 571 13 496 9 C400 2 294 3 226 12"
          className="md:hidden"
          pathLength="1"
        />
        <path
          d="M365 12 C288 4 125 3 54 15 C15 22 2 45 4 78 C6 121 38 145 142 151 C248 158 417 148 499 131 C557 119 592 101 591 73 C590 38 544 16 445 8 C340 0 231 7 178 15"
          className="hidden md:block"
          pathLength="1"
        />
      </svg>
      {children}
    </div>
  );
}
