"use client";

import { motion, useReducedMotion, useTransform } from "motion/react";

import { Spring, SpringElement, SpringProvider, useSpring } from "@/components/ui/spring";

function SpringLogo() {
  const { springX, springY, isDragging } = useSpring();
  const reduceMotion = useReducedMotion();
  const hintOpacity = useTransform(() => {
    const x = springX.get();
    const y = springY.get();
    return !isDragging && x === 0 && y === 0 ? 1 : 0;
  });

  return (
    <>
      <SpringElement className="size-14" whileHover={reduceMotion ? undefined : { scale: 1.05 }}>
        <img
          src="https://arhamkhnz.com/images/smile-icon.svg"
          alt="Arham’s smiley"
          draggable={false}
          className="size-full rounded-[24%] shadow-sm select-none"
        />
      </SpringElement>
      <motion.span
        className="pointer-events-none absolute top-full left-1/2 mt-3 -translate-x-1/2 text-xs whitespace-nowrap text-neutral-500 select-none motion-safe:transition-opacity"
        style={{ opacity: hintOpacity }}
      >
        Drag me
      </motion.span>
    </>
  );
}

export function Example() {
  return (
    <SpringProvider>
      <Spring className="text-neutral-500" />
      <SpringLogo />
    </SpringProvider>
  );
}
