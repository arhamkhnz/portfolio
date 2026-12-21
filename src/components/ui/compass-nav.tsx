"use client";

import { useEffect, useState } from "react";

import { type LucideIcon, MousePointer2 } from "lucide-react";
import { motion, MotionConfig, useReducedMotion, useSpring, type Variants } from "motion/react";

type CompassNavProps = {
  size?: number;
  items: CompassNavItem[];
  menuButtonConfig?: MenuButtonConfig;
  defaultActiveId?: number;
  onActiveChange?: (id: number) => void;
};

type CompassNavItem = {
  id: number;
  icon: LucideIcon;
  label: string;
  angle: number;
};

type MenuButtonConfig = {
  iconSize?: number;
  buttonSize?: number;
  buttonPadding?: number;
};

const POINTER_BASE_DEG = 45;
const BUTTON_SPRING = { type: "spring", stiffness: 200, damping: 25 } as const;
const EXPAND_SPRING = { ...BUTTON_SPRING, damping: 35, delay: 0.05 };

const LABEL_VARIANTS: Variants = {
  inactive: { opacity: 0, x: 4, width: 0, transitionEnd: { visibility: "hidden" } },
  active: { opacity: 1, x: 0, width: "auto", visibility: "visible" },
};

function MenuButton({
  item,
  isActive,
  onActivate,
  menuButtonConfig,
}: {
  item: CompassNavItem;
  isActive: boolean;
  onActivate: () => void;
  menuButtonConfig?: MenuButtonConfig;
}) {
  const { icon: Icon, label } = item;
  const { iconSize = 20, buttonSize = 40, buttonPadding = 8 } = menuButtonConfig ?? {};
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      aria-pressed={isActive}
      aria-label={label}
      onClick={onActivate}
      initial={false}
      animate={isActive ? "active" : "inactive"}
      variants={{
        inactive: { maxWidth: buttonSize },
        active: { maxWidth: Math.max(buttonSize, 140) },
      }}
      transition={reduceMotion ? { duration: 0 } : isActive ? EXPAND_SPRING : BUTTON_SPRING}
      className="flex cursor-pointer items-center gap-1 overflow-hidden rounded-full border border-neutral-800 bg-background font-medium whitespace-nowrap text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-200"
      style={{ height: buttonSize, minWidth: buttonSize, padding: buttonPadding }}
    >
      <span className="grid aspect-square h-full shrink-0 place-content-center">
        <Icon aria-hidden="true" size={iconSize} />
      </span>
      <motion.span variants={LABEL_VARIANTS} transition={BUTTON_SPRING} className="text-sm">
        {label}
      </motion.span>
    </motion.button>
  );
}

function CompassNav({ size = 180, items, menuButtonConfig, defaultActiveId, onActiveChange }: CompassNavProps) {
  const [activeId, setActiveId] = useState(defaultActiveId);
  const target = (items.find((item) => item.id === activeId)?.angle ?? 0) + POINTER_BASE_DEG;
  const rotation = useSpring(target, { stiffness: 220, damping: 26 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const turns = Math.round((rotation.get() - target) / 360);
    const nearest = target + turns * 360;
    if (reduceMotion) rotation.jump(nearest);
    else rotation.set(nearest);
  }, [reduceMotion, rotation, target]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="group"
        aria-label="Compass navigation"
        className="relative aspect-square max-w-full rounded-full border border-neutral-800 dark:border-neutral-200"
        style={{ width: size }}
      >
        <motion.div
          aria-hidden="true"
          initial={false}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ rotate: rotation }}
        >
          <MousePointer2 className="size-5 text-foreground" />
        </motion.div>
        {items.map((item) => {
          const radians = (item.angle * Math.PI) / 180;
          return (
            <div
              key={item.id}
              className="absolute w-max -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${50 + 50 * Math.sin(radians)}%`,
                top: `${50 - 50 * Math.cos(radians)}%`,
              }}
            >
              <MenuButton
                item={item}
                isActive={activeId === item.id}
                onActivate={() => {
                  setActiveId(item.id);
                  onActiveChange?.(item.id);
                }}
                menuButtonConfig={menuButtonConfig}
              />
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}

export { CompassNav, type CompassNavItem, type MenuButtonConfig, type CompassNavProps };
