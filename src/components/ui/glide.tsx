"use client";

import { useEffect, useId, useRef, useState } from "react";

import { Avatar } from "@base-ui/react/avatar";
import { Tooltip } from "@base-ui/react/tooltip";
import { cn } from "cn";
import { LayoutGroup, motion, MotionConfig, type Transition, useReducedMotion } from "motion/react";

type GlideItem = {
  id: number;
  name: string;
  src: string;
  fallback?: string;
  allowed: boolean;
};

type Group = "Allowed" | "Silenced";

type GlideProps = {
  items: GlideItem[];
  onStatusChange?: (id: number, allowed: boolean) => void;
  transition?: Transition;
  className?: string;
};

const ITEM_SPRING = { type: "spring", stiffness: 200, damping: 25 } as const;
const GROUP_SPRING = { type: "spring", stiffness: 150, damping: 20 } as const;

function Glide({ items, onStatusChange, transition = ITEM_SPRING, className }: GlideProps) {
  const groupId = useId();
  const reduceMotion = useReducedMotion();
  const [list, setList] = useState(items);
  const [keyboardId, setKeyboardId] = useState<number | null>(null);
  const [togglingGroup, setTogglingGroup] = useState<Group | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  function toggleStatus(item: GlideItem, keyboard: boolean) {
    const next = { ...item, allowed: !item.allowed };
    clearTimeout(resetTimer.current);
    if (reduceMotion) {
      setTogglingGroup(null);
    } else {
      setTogglingGroup(item.allowed ? "Allowed" : "Silenced");
      resetTimer.current = setTimeout(() => setTogglingGroup(null), 500);
    }

    setKeyboardId(keyboard ? item.id : null);
    setList((prev) => [...prev.filter((entry) => entry.id !== item.id), next]);
    onStatusChange?.(next.id, next.allowed);
  }

  function renderGroup(label: Group) {
    const allowed = label === "Allowed";
    const group = list.filter((item) => item.allowed === allowed);
    if (!group.length) return null;

    return (
      <motion.div
        layout
        role="group"
        aria-label={label}
        className={cn(
          "flex items-center -space-x-3 rounded-full bg-neutral-300 p-0.5 dark:bg-neutral-700",
          togglingGroup === label ? "z-5" : "z-10",
        )}
        transition={GROUP_SPRING}
      >
        {group.map((item) => (
          <Tooltip.Trigger
            key={item.id}
            payload={item.name}
            delay={0}
            closeDelay={100}
            type="button"
            aria-label={`Allow notifications from ${item.name}`}
            aria-pressed={allowed}
            autoFocus={keyboardId === item.id}
            className="cursor-pointer rounded-full focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={(event) => toggleStatus(item, event.detail === 0)}
            render={
              <motion.button
                layoutId={`item-${item.id}`}
                transition={transition}
                whileHover={reduceMotion || togglingGroup ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.95 }}
              />
            }
          >
            <Avatar.Root
              className={cn(
                "relative flex size-12 overflow-hidden rounded-full border-3 border-neutral-300 bg-white dark:border-neutral-700",
                !allowed && "grayscale",
              )}
            >
              <Avatar.Image src={item.src} alt="" className="m-auto size-6 object-contain" />
              <Avatar.Fallback className="flex size-full items-center justify-center bg-neutral-100">
                {item.fallback ?? item.name[0]}
              </Avatar.Fallback>
            </Avatar.Root>
          </Tooltip.Trigger>
        ))}
      </motion.div>
    );
  }

  const groups = (
    <LayoutGroup id={groupId}>
      {renderGroup("Allowed")}
      {renderGroup("Silenced")}
    </LayoutGroup>
  );

  return (
    <MotionConfig reducedMotion="user">
      <Tooltip.Root<string>
        onOpenChange={(open, details) => {
          if (open && togglingGroup && details.reason === "trigger-hover") details.cancel();
        }}
      >
        {({ payload }) => (
          <div className={cn("flex items-center gap-5", className)}>
            {groups}
            <GlideTooltip name={payload} />
          </div>
        )}
      </Tooltip.Root>
    </MotionConfig>
  );
}

function GlideTooltip({ name }: { name: string | undefined }) {
  return (
    <Tooltip.Portal>
      <Tooltip.Positioner
        sideOffset={10}
        collisionPadding={8}
        className="z-50 h-(--positioner-height) w-(--positioner-width) data-anchor-hidden:invisible transition-[top,left,right,bottom,transform] duration-200 ease-out data-instant:transition-none motion-reduce:transition-none"
      >
        <Tooltip.Popup
          className="relative h-(--popup-height,auto) w-(--popup-width,auto) origin-(--transform-origin) rounded-md bg-neutral-900 text-xs text-neutral-50 transition-[width,height,opacity,scale] duration-200 ease-out data-instant:transition-none motion-reduce:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0"
        >
          <Tooltip.Arrow
            className="size-2.5 rotate-45 rounded-xs bg-neutral-900 duration-200 ease-out motion-safe:transition-[left,top] motion-reduce:transition-none data-[side=top]:-bottom-1 data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1"
          />
          <Tooltip.Viewport className="relative size-full overflow-clip px-3 py-1.5 whitespace-nowrap motion-safe:*:transition-opacity *:data-ending-style:opacity-0 *:data-starting-style:opacity-0">
            {name}
          </Tooltip.Viewport>
        </Tooltip.Popup>
      </Tooltip.Positioner>
    </Tooltip.Portal>
  );
}

export { Glide, type GlideItem, type GlideProps };
