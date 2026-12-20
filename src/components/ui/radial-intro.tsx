"use client";

import { type CSSProperties, useRef } from "react";

import { animate, type AnimationSequence, delay, useScopeMotion } from "motion/react";

type OrbitItem = {
  id: number;
  name: string;
  src: string;
};

type RadialIntroProps = {
  orbitItems: OrbitItem[];
  stageSize?: number;
  imageSize?: number;
};

const spring = {
  type: "spring",
  stiffness: 300,
  damping: 35,
  restSpeed: 0.01,
  restDelta: 0.01,
} as const;

const spin = { duration: 30, ease: "linear", repeat: Infinity } as const;

export function RadialIntro({ orbitItems, stageSize = 320, imageSize = 60 }: RadialIntroProps) {
  const stage = useRef<HTMLDivElement>(null);
  const step = 360 / Math.max(orbitItems.length, 1);
  const imageWidth = `${(imageSize / stageSize) * 100}%`;
  const lift = `${((imageSize - stageSize) / (2 * imageSize)) * 100}%`;

  useScopeMotion(
    stage,
    () => {
      if (!stage.current) return;
      const arms = stage.current.querySelectorAll<HTMLElement>("[data-arm]");
      const images = stage.current.querySelectorAll("img");
      if (!arms.length) return;

      const placement: AnimationSequence = [];
      arms.forEach((arm, i) => {
        const angle = i * step;
        placement.push(
          [arm, { rotate: angle }, { ...spring, at: 0 }],
          [images[i], { rotate: -angle, opacity: 1 }, { ...spring, at: 0 }],
        );
      });

      delay(() => animate(images, { y: ["0%", lift] }, spring), 250);
      delay(() => animate(placement), 700);
      delay(() => {
        arms.forEach((arm, i) => {
          const angle = i * step;
          animate(arm, { rotate: [angle, angle + 360] }, spin);
          animate(images[i], { rotate: [-angle, -angle - 360] }, spin);
        });
      }, 1300);
    },
    { matchMedia: "motion", deps: [step, lift] },
  );

  return (
    <div ref={stage} className="relative aspect-square max-w-full overflow-clip" style={{ width: stageSize }}>
      {orbitItems.map((item, i) => (
        <div
          key={item.id}
          data-arm
          className="absolute inset-0 motion-reduce:rotate-(--angle)"
          style={{ zIndex: orbitItems.length - i, "--angle": `${i * step}deg` } as CSSProperties}
        >
          <img
            className="absolute top-1/2 left-1/2 aspect-square -translate-1/2 rounded-full object-cover opacity-0 motion-reduce:top-0 motion-reduce:translate-y-0 motion-reduce:-rotate-(--angle) motion-reduce:opacity-100"
            style={{ width: imageWidth, opacity: i === 0 ? 1 : undefined }}
            src={item.src}
            alt={item.name}
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}
