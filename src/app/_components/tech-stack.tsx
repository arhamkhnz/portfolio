"use client";

import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "motion/react";

import { techStackBadges } from "./tech-stack-badges";

export default function TechStack({ onClose }: { onClose: () => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const [drop, setDrop] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  const isStatic = useReducedMotion() || unavailable;

  useEffect(() => {
    const element = stage.current;
    if (!element || isStatic) return;

    const controller = new AbortController();
    const { signal } = controller;
    const pause = new Promise((resolve) => setTimeout(resolve, drop ? 0 : 550));
    Promise.all([import("./stack-physics"), pause])
      .then(([{ dropStack }]) => {
        if (!signal.aborted) dropStack(element, signal);
      })
      .catch(() => {
        if (!signal.aborted) setUnavailable(true);
      });

    return () => controller.abort();
  }, [drop, isStatic]);

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <p>Remember, you asked for it.</p>
        <div className="z-30 ml-auto flex gap-5 text-neutral-600">
          {!isStatic && (
            <button type="button" className="cursor-pointer" onClick={() => setDrop(drop + 1)}>
              Drop again
            </button>
          )}
          <button type="button" className="cursor-pointer" onClick={onClose}>
            Put them away
          </button>
        </div>
      </div>
      <div className={isStatic ? "" : "flex h-96 items-end min-[360px]:h-88 min-[440px]:h-76 sm:h-60 lg:contents"}>
        <div
          ref={stage}
          className={
            isStatic
              ? "flex flex-wrap gap-2"
              : "pointer-events-none absolute inset-x-0 z-20 h-screen overflow-clip lg:fixed lg:inset-0 lg:h-auto"
          }
        >
          {techStackBadges.map(({ name, colors, icon, iconClass, wordmark }) => (
            <button
              key={name}
              data-block=""
              type="button"
              disabled={isStatic}
              title={isStatic ? undefined : "Drag me or give me a toss"}
              aria-label={isStatic ? name : `Toss ${name}`}
              className="inline-flex rounded-full text-[15px] leading-none tracking-tight whitespace-nowrap outline-offset-2 select-none enabled:pointer-events-auto enabled:absolute enabled:top-0 enabled:left-0 enabled:transform-[translateY(-150%)] enabled:cursor-grab enabled:touch-none enabled:active:cursor-grabbing xl:text-lg"
            >
              <span
                className={`pointer-events-none inline-flex h-10 items-center gap-1.5 rounded-full border-[3px] border-white px-3 font-[550] shadow-[0_0_0_1px_#0001,0_2px_3px_#0000001b,0_5px_10px_#0000000e] xl:h-12 xl:gap-2 ${colors}`}
              >
                <img
                  src={`/tech-stack/${icon}.svg`}
                  alt={wordmark ? name : ""}
                  width={24}
                  height={24}
                  draggable={false}
                  className={`h-[1.2em] object-contain ${iconClass ?? "w-[1.2em]"}`}
                />
                {!wordmark && name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
