"use client";

import * as React from "react";

import { ContextMenu } from "@base-ui/react/context-menu";
import { cn } from "cn";
import type { LucideIcon } from "lucide-react";
import { motion, AnimatePresence, MotionConfig, useReducedMotion, type Transition } from "motion/react";

type RadialMenuProps = {
  children?: React.ReactNode;
  menuItems: MenuItem[];
  size?: number;
  iconSize?: number;
  bandWidth?: number;
  innerGap?: number;
  outerGap?: number;
  outerRingWidth?: number;
  onSelect?: (item: MenuItem) => void;
};

type MenuItem = {
  id: number;
  label: string;
  icon: LucideIcon;
};

type Point = { x: number; y: number };

const menuTransition: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 1,
};

const FULL_CIRCLE = 360;
const START_ANGLE = -90;

function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

function polarToCartesian(radius: number, angleDeg: number): Point {
  const rad = degToRad(angleDeg);
  return {
    x: Math.cos(rad) * radius,
    y: Math.sin(rad) * radius,
  };
}

function slicePath(index: number, total: number, wedgeRadius: number, innerRadius: number) {
  if (total <= 0) return "";

  // single item → full donut ring
  if (total === 1) {
    return `
      M ${wedgeRadius} 0
      A ${wedgeRadius} ${wedgeRadius} 0 1 1 ${-wedgeRadius} 0
      A ${wedgeRadius} ${wedgeRadius} 0 1 1 ${wedgeRadius} 0
      M ${innerRadius} 0
      A ${innerRadius} ${innerRadius} 0 1 0 ${-innerRadius} 0
      A ${innerRadius} ${innerRadius} 0 1 0 ${innerRadius} 0
    `;
  }

  const anglePerSlice = FULL_CIRCLE / total;
  const midDeg = START_ANGLE + anglePerSlice * index;
  const halfSlice = anglePerSlice / 2;

  const startDeg = midDeg - halfSlice;
  const endDeg = midDeg + halfSlice;

  const outerStart = polarToCartesian(wedgeRadius, startDeg);
  const outerEnd = polarToCartesian(wedgeRadius, endDeg);
  const innerStart = polarToCartesian(innerRadius, startDeg);
  const innerEnd = polarToCartesian(innerRadius, endDeg);

  const largeArcFlag = anglePerSlice > 180 ? 1 : 0;

  return `
    M ${outerStart.x} ${outerStart.y}
    A ${wedgeRadius} ${wedgeRadius} 0 ${largeArcFlag} 1 ${outerEnd.x} ${outerEnd.y}
    L ${innerEnd.x} ${innerEnd.y}
    A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${innerStart.x} ${innerStart.y}
    Z
  `;
}

function RadialMenu({
  children,
  menuItems,
  size = 240,
  iconSize = 18,
  bandWidth = 50,
  innerGap = 8,
  outerGap = 8,
  outerRingWidth = 12,
  onSelect,
}: RadialMenuProps) {
  const radius = size / 2;

  const outerRingOuterRadius = radius;
  const outerRingInnerRadius = outerRingOuterRadius - outerRingWidth;

  const wedgeOuterRadius = outerRingInnerRadius - outerGap;
  const wedgeInnerRadius = wedgeOuterRadius - bandWidth;

  const iconRingRadius = (wedgeOuterRadius + wedgeInnerRadius) / 2;

  const centerRadius = Math.max(wedgeInnerRadius - innerGap, 0);

  const slice = 360 / menuItems.length;

  const triggerRef = React.useRef<HTMLDivElement>(null);
  const itemRefs = React.useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const [open, setOpen] = React.useState<boolean>(false);
  const closedScale = useReducedMotion() ? 1 : 0.05;

  const resetActive = () => setActiveIndex(null);

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) resetActive();
  };

  return (
    <ContextMenu.Root open={open} onOpenChange={handleOpenChange}>
      <ContextMenu.Trigger
        ref={triggerRef}
        tabIndex={0}
        className="select-none rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
      >
        {children ? (
          children
        ) : (
          <div className="size-80 flex justify-center items-center border-2 border-dashed rounded-lg">
            Right-click here.
          </div>
        )}
      </ContextMenu.Trigger>

      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {open && (
            <ContextMenu.Portal keepMounted>
              <ContextMenu.Positioner
                align="center"
                sideOffset={({ positioner }) => -positioner.height / 2}
                className="outline-none"
              >
                <ContextMenu.Popup
                  finalFocus={triggerRef}
                  style={{ width: size, height: size }}
                  className="relative overflow-hidden rounded-full bg-neutral-100 shadow-lg ring-1 ring-black/5 outline-none"
                  render={
                    <motion.div
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: closedScale }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: closedScale }}
                      transition={menuTransition}
                    />
                  }
                >
                  <svg
                    className="absolute inset-0 size-full"
                    viewBox={`${-radius} ${-radius} ${radius * 2} ${radius * 2}`}
                  >
                    {menuItems.map((item, index) => {
                      const Icon = item.icon;
                      const midDeg = START_ANGLE + slice * index;
                      const { x: iconX, y: iconY } = polarToCartesian(iconRingRadius, midDeg);
                      const ICON_BOX = iconSize * 2;
                      const isActive = activeIndex === index;
                      const wedgeFill = isActive ? "fill-neutral-800" : "fill-white";
                      const handleWedgeClick = () => itemRefs.current[index]?.click();

                      return (
                        <g
                          key={item.id}
                          className={cn("cursor-pointer", isActive ? "text-white" : "text-neutral-600")}
                          onMouseEnter={() => {
                            setActiveIndex(index);
                            itemRefs.current[index]?.focus();
                          }}
                        >
                          <path
                            onClick={handleWedgeClick}
                            d={slicePath(index, menuItems.length, outerRingOuterRadius, outerRingInnerRadius)}
                            className={wedgeFill}
                          />
                          <path
                            onClick={handleWedgeClick}
                            d={slicePath(index, menuItems.length, wedgeOuterRadius, wedgeInnerRadius)}
                            className={cn("stroke-neutral-200 stroke-1", wedgeFill)}
                          />

                          <foreignObject
                            x={iconX - ICON_BOX / 2}
                            y={iconY - ICON_BOX / 2}
                            width={ICON_BOX}
                            height={ICON_BOX}
                          >
                            <ContextMenu.Item
                              ref={(el) => {
                                itemRefs.current[index] = el as HTMLElement | null;
                              }}
                              onFocus={() => setActiveIndex(index)}
                              onClick={() => {
                                onSelect?.(item);
                              }}
                              label={item.label}
                              aria-label={item.label}
                              className="flex size-full items-center justify-center rounded-full outline-none"
                            >
                              <Icon style={{ height: iconSize, width: iconSize }} />
                            </ContextMenu.Item>
                          </foreignObject>
                        </g>
                      );
                    })}

                    <circle cx={0} cy={0} r={centerRadius} className="fill-white stroke-neutral-200 stroke-1" />
                    <circle cx={0} cy={0} r={3} className="fill-neutral-400" />
                  </svg>
                </ContextMenu.Popup>
              </ContextMenu.Positioner>
            </ContextMenu.Portal>
          )}
        </AnimatePresence>
      </MotionConfig>
    </ContextMenu.Root>
  );
}

export { RadialMenu };
