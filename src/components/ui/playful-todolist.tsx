"use client";

import { useState } from "react";

import { Checkbox } from "@base-ui/react/checkbox";
import { motion, MotionConfig, type Transition, useReducedMotion } from "motion/react";

const checkboxItems = [
  { id: 1, label: "No Friday deployment 🚫", defaultChecked: false },
  { id: 2, label: "Touch grass 🌱", defaultChecked: true },
  { id: 3, label: "Post daily on X ✍️", defaultChecked: false },
];

const getPathTransition = (isChecked: boolean): Transition => ({
  pathLength: { duration: 1, ease: "easeInOut" },
  opacity: {
    duration: 0.01,
    delay: isChecked ? 0 : 1,
  },
});

function TodoItem({ label, defaultChecked }: (typeof checkboxItems)[number]) {
  const [checked, setChecked] = useState(defaultChecked);
  const reduceMotion = useReducedMotion();
  const pathState = { pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 };

  return (
    <label className="flex cursor-pointer items-center gap-2">
      <Checkbox.Root
        checked={checked}
        onCheckedChange={setChecked}
        render={<motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} />}
        className="flex size-5 shrink-0 items-center justify-center rounded-md border border-neutral-500/80 bg-neutral-200 transition-colors duration-500 outline-none focus-visible:ring-3 focus-visible:ring-neutral-400/50 focus-visible:ring-offset-2 data-checked:border-transparent data-checked:bg-neutral-950 data-checked:text-neutral-50 motion-reduce:transition-none dark:bg-white/15 dark:focus-visible:ring-neutral-500/50 dark:data-checked:bg-neutral-50 dark:data-checked:text-neutral-950"
      >
        <Checkbox.Indicator keepMounted>
          <svg
            aria-hidden="true"
            className="size-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.5}
          >
            <motion.path
              d="M4.5 12.75l6 6 9-13.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={pathState}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.2, delay: checked ? 0.2 : 0 }}
            />
          </svg>
        </Checkbox.Indicator>
      </Checkbox.Root>
      <span className="relative">
        <span className="text-sm leading-none font-medium">{label}</span>
        <svg
          aria-hidden="true"
          width="340"
          height="32"
          viewBox="0 0 340 32"
          className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none z-20 w-full h-10"
        >
          <motion.path
            d="M 10 16.91 s 79.8 -11.36 98.1 -11.34 c 22.2 0.02 -47.82 14.25 -33.39 22.02 c 12.61 6.77 124.18 -27.98 133.31 -17.28 c 7.52 8.38 -26.8 20.02 4.61 22.05 c 24.55 1.93 113.37 -20.36 113.37 -20.36"
            vectorEffect="non-scaling-stroke"
            strokeWidth={2}
            strokeLinecap="round"
            strokeMiterlimit={10}
            fill="none"
            initial={false}
            animate={pathState}
            transition={reduceMotion ? { duration: 0 } : getPathTransition(checked)}
            className="stroke-neutral-900 dark:stroke-neutral-100"
          />
        </svg>
      </span>
    </label>
  );
}

function PlayfulTodolist() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-66 max-w-full space-y-6 rounded-2xl bg-neutral-100 p-6 text-neutral-950 dark:bg-neutral-900 dark:text-neutral-50">
        {checkboxItems.map((item, idx) => (
          <div key={item.id} className="space-y-6">
            <TodoItem {...item} />
            {idx !== checkboxItems.length - 1 && (
              <div className="border-t border-neutral-300 dark:border-neutral-700" />
            )}
          </div>
        ))}
      </div>
    </MotionConfig>
  );
}

export { PlayfulTodolist };
