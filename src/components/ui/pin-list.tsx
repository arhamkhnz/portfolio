"use client";

import { type ElementType, useId, useState } from "react";

import { cn } from "cn";
import { Pin } from "lucide-react";
import {
  AnimatePresence,
  type HTMLMotionProps,
  LayoutGroup,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";

type PinListItem = {
  id: number;
  name: string;
  info: string;
  icon: ElementType;
  pinned: boolean;
};

type PinListProps = Omit<HTMLMotionProps<"div">, "children"> & {
  items: PinListItem[];
  unpinnedLabel?: string;
  onPinnedChange?: (id: number, pinned: boolean) => void;
  labelClassName?: string;
  pinnedSectionClassName?: string;
  unpinnedSectionClassName?: string;
};

const ROW_SPRING = { type: "spring", stiffness: 320, damping: 25, mass: 0.8 } as const;

function PinList({
  items,
  unpinnedLabel = "All Items",
  onPinnedChange,
  transition = ROW_SPRING,
  className,
  labelClassName,
  pinnedSectionClassName,
  unpinnedSectionClassName,
  ...props
}: PinListProps) {
  const groupId = useId();
  const reduceMotion = useReducedMotion();
  const [list, setList] = useState(items);
  const [movingItems, setMovingItems] = useState<PinListItem[]>([]);
  const [keyboardId, setKeyboardId] = useState<number | null>(null);
  const canHover = reduceMotion || movingItems.length === 0;
  const pinned = list.filter((item) => item.pinned);
  const unpinned = list.filter((item) => !item.pinned);

  function togglePin(item: PinListItem, keyboard: boolean) {
    const next = { ...item, pinned: !item.pinned };
    setKeyboardId(keyboard ? item.id : null);
    if (!reduceMotion) {
      setMovingItems((prev) => [...prev.filter((row) => row.id !== item.id), next]);
    }
    setList((prev) => {
      const rest = prev.filter((row) => row.id !== item.id);
      return next.pinned ? [...rest, next] : [next, ...rest];
    });
    onPinnedChange?.(next.id, next.pinned);
  }

  function renderRow(item: PinListItem) {
    const isMoving = movingItems.includes(item);

    return (
      <motion.button
        key={item.id}
        type="button"
        aria-pressed={item.pinned}
        autoFocus={keyboardId === item.id}
        layoutId={`item-${item.id}`}
        transition={transition}
        whileTap={{ scale: 0.98 }}
        onClick={(event) => togglePin(item, event.detail === 0)}
        onLayoutAnimationComplete={() => {
          if (isMoving) setMovingItems((prev) => prev.filter((row) => row !== item));
        }}
        className={cn(
          "group/pin relative flex w-full cursor-pointer items-center gap-2 rounded-2xl bg-neutral-200 p-2 text-left select-none dark:bg-neutral-800",
          "focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-colors",
          canHover && "hover:bg-neutral-300/70 dark:hover:bg-neutral-700",
          isMoving && "z-10",
        )}
      >
        <span className="shrink-0 rounded-lg bg-background p-2">
          <item.icon aria-hidden="true" className="size-5 text-neutral-500 dark:text-neutral-400" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold">
            <span className="sr-only">Pin </span>
            {item.name}
          </span>
          <span className="block text-xs font-medium text-neutral-500 dark:text-neutral-400">{item.info}</span>
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "ml-3 grid size-8 shrink-0 place-items-center rounded-full bg-neutral-400 text-white dark:bg-neutral-600",
            !item.pinned && [
              "scale-90 opacity-0 motion-safe:transition-[opacity,scale]",
              canHover && "group-hover/pin:scale-100 group-hover/pin:opacity-100",
              "group-focus-visible/pin:scale-100 group-focus-visible/pin:opacity-100",
              "pointer-coarse:scale-100 pointer-coarse:opacity-100",
            ],
          )}
        >
          <Pin className={cn("size-4", item.pinned && "fill-current")} />
        </span>
      </motion.button>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id={groupId}>
        <motion.div className={cn("relative", className)} {...props}>
          {pinned.length > 0 && (
            <div className={cn("space-y-3", unpinned.length > 0 && "mb-10", pinnedSectionClassName)}>
              {pinned.map(renderRow)}
            </div>
          )}
          <AnimatePresence initial={false} mode="popLayout">
            {unpinned.length > 0 && (
              <motion.p
                key="unpinned-label"
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ layout: transition, opacity: { duration: 0.22, ease: "easeInOut" } }}
                className={cn("mb-2 px-3 text-sm font-medium text-neutral-500 dark:text-neutral-300", labelClassName)}
              >
                {unpinnedLabel}
              </motion.p>
            )}
          </AnimatePresence>
          {unpinned.length > 0 && (
            <div className={cn("space-y-3", unpinnedSectionClassName)}>{unpinned.map(renderRow)}</div>
          )}
        </motion.div>
      </LayoutGroup>
    </MotionConfig>
  );
}

export { PinList, type PinListProps, type PinListItem };
