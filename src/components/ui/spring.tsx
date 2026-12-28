"use client";

import * as React from "react";

import {
  type HTMLMotionProps,
  motion,
  MotionConfig,
  type MotionValue,
  type SpringOptions,
  useMotionValue,
  useReducedMotion,
  useSpring as useMotionSpring,
  useTransform,
} from "motion/react";

type SpringPathConfig = {
  coilCount?: number;
  amplitudeMin?: number;
  amplitudeMax?: number;
  curveRatioMin?: number;
  curveRatioMax?: number;
  bezierOffset?: number;
};

function generateSpringPath(dx: number, dy: number, pathConfig: SpringPathConfig) {
  const {
    coilCount = 8,
    amplitudeMin = 8,
    amplitudeMax = 20,
    curveRatioMin = 0.5,
    curveRatioMax = 1,
    bezierOffset = 8,
  } = pathConfig;

  const dist = Math.hypot(dx, dy);
  let path = "M0,0";
  if (dist < 2) return path;
  const d = dist / coilCount;
  const h = Math.max(0.8, 1 - (dist - 40) / 200);
  const amplitude = Math.max(amplitudeMin, Math.min(amplitudeMax, amplitudeMax * h));
  const curveRatio =
    dist <= 40
      ? curveRatioMax
      : dist <= 120
        ? curveRatioMax - ((dist - 40) / 80) * (curveRatioMax - curveRatioMin)
        : curveRatioMin;
  const ux = dx / dist;
  const uy = dy / dist;
  const perpX = -uy;
  const perpY = ux;

  for (let i = 0; i < coilCount; i++) {
    const sx = ux * (i * d);
    const sy = uy * (i * d);
    const ex = ux * ((i + 1) * d);
    const ey = uy * ((i + 1) * d);

    const mx = ux * ((i + 0.5) * d) + perpX * amplitude;
    const my = uy * ((i + 0.5) * d) + perpY * amplitude;

    const c1x = sx + d * curveRatio * ux;
    const c1y = sy + d * curveRatio * uy;
    const c2x = mx + ux * bezierOffset;
    const c2y = my + uy * bezierOffset;
    const c3x = mx - ux * bezierOffset;
    const c3y = my - uy * bezierOffset;
    const c4x = ex - d * curveRatio * ux;
    const c4y = ey - d * curveRatio * uy;

    path += ` C${c1x},${c1y} ${c2x},${c2y} ${mx},${my}`;
    path += ` C${c3x},${c3y} ${c4x},${c4y} ${ex},${ey}`;
  }
  return path;
}

type SpringContextType = {
  childRef: React.RefObject<HTMLDivElement | null>;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  isDragging: boolean;
  setIsDragging: (isDragging: boolean) => void;
  path: MotionValue<string>;
};

const SpringContext = React.createContext<SpringContextType | null>(null);

function useSpring() {
  const context = React.useContext(SpringContext);
  if (!context) throw new Error("useSpring must be used within a SpringProvider");
  return context;
}

type SpringProviderProps = {
  children: React.ReactNode;
  pathConfig?: SpringPathConfig;
  transition?: SpringOptions;
};

function SpringProvider({
  children,
  transition = { stiffness: 200, damping: 16 },
  pathConfig = {},
}: SpringProviderProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useMotionSpring(x, transition);
  const springY = useMotionSpring(y, transition);

  const childRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  React.useEffect(() => {
    if (!isDragging) return;
    const previous = document.body.style.cursor;
    document.body.style.cursor = "grabbing";
    return () => {
      document.body.style.cursor = previous;
    };
  }, [isDragging]);

  const path = useTransform(() => generateSpringPath(springX.get(), springY.get(), pathConfig));

  return (
    <SpringContext.Provider
      value={{
        springX,
        springY,
        x,
        y,
        isDragging,
        setIsDragging,
        childRef,
        path,
      }}
    >
      <MotionConfig reducedMotion="user">
        <div className="relative isolate w-fit">{children}</div>
      </MotionConfig>
    </SpringContext.Provider>
  );
}

type SpringProps = React.SVGProps<SVGSVGElement>;

function Spring({ style, ...props }: SpringProps) {
  const { path } = useSpring();

  return (
    <svg
      aria-hidden="true"
      width="1"
      height="1"
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        zIndex: -1,
        overflow: "visible",
        pointerEvents: "none",
        ...style,
      }}
      {...props}
    >
      <motion.path
        d={path}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
        strokeWidth={2}
        fill="none"
      />
    </svg>
  );
}

type SpringElementProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: React.ReactElement;
};

function SpringElement({ ref, style, onDragStart, onDragEnd, ...props }: SpringElementProps) {
  const { childRef, isDragging, setIsDragging, springX, springY, x, y } = useSpring();
  const reduceMotion = useReducedMotion();

  React.useImperativeHandle(ref, () => childRef.current as HTMLDivElement);

  return (
    <motion.div
      ref={childRef}
      style={{ cursor: isDragging ? "grabbing" : "grab", x: springX, y: springY, ...style }}
      drag
      dragMomentum={false}
      {...props}
      _dragX={x}
      _dragY={y}
      onDragStart={(event, info) => {
        setIsDragging(true);
        onDragStart?.(event, info);
      }}
      onDragEnd={(event, info) => {
        x.jump(0);
        y.jump(0);
        if (reduceMotion) {
          springX.jump(0);
          springY.jump(0);
        }
        setIsDragging(false);
        onDragEnd?.(event, info);
      }}
    />
  );
}

export {
  SpringProvider,
  Spring,
  SpringElement,
  useSpring,
  type SpringProviderProps,
  type SpringProps,
  type SpringElementProps,
  type SpringPathConfig,
  type SpringContextType,
};
