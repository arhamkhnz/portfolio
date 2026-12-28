"use client";

import { type PointerEvent, type ReactNode, useCallback, useLayoutEffect, useRef, useState } from "react";

import { ArrowLeft } from "@keyline-icons/react/icons/arrow-left";
import { ChevronRight } from "@keyline-icons/react/icons/chevron-right";
import { cn } from "cn";
import Link from "next/link";

import SectionHeader from "./section-header";

type CarouselItem = { slug: string; title: string; preview: ReactNode };

let previewReturn: { slug: string; top?: number } | undefined;

export function BackToPreviews({ slug }: { slug: string }) {
  return (
    <Link
      href="/"
      scroll={false}
      onNavigate={() => {
        previewReturn ??= { slug };
      }}
      aria-label="Back to previews"
      className="relative -mr-2.5 flex h-7 shrink-0 items-center gap-1 rounded-md px-2.5 text-sm text-neutral-500 hover:text-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:after:absolute pointer-coarse:after:-inset-2"
    >
      <ArrowLeft aria-hidden="true" className="size-4" />
      Back
    </Link>
  );
}

function nearestSlide(offsets: number[], left: number) {
  return offsets.reduce((best, x, i) => (Math.abs(x - left) < Math.abs(offsets[best] - left) ? i : best), 0);
}

export default function ComponentCarousel({ items }: { items: CarouselItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const returnPosition = useRef(previewReturn);
  const positions = useRef<number[]>([]);
  const settledIndex = useRef(0);
  const drag = useRef<{ id: number; x: number; left: number } | null>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");

  const selectSlide = useCallback(
    (index: number) => {
      setActiveIndex(index);
      if (index === settledIndex.current) return;
      setAnnouncement(`${items[index].title}, ${index + 1} of ${items.length}`);
      settledIndex.current = index;
    },
    [items],
  );

  useLayoutEffect(() => {
    const track = trackRef.current;
    const strip = track?.firstElementChild;
    if (!track || !(strip instanceof HTMLElement) || !strip.childElementCount) return;

    const slides = Array.from(strip.children) as HTMLElement[];
    const saved = returnPosition.current;
    previewReturn = undefined;
    if (saved) {
      settledIndex.current = Math.max(
        0,
        items.findIndex((item) => item.slug === saved.slug),
      );
    }
    let timer: ReturnType<typeof setTimeout>;
    let trackWidth = -1;
    let stripWidth = -1;

    const measure = () => {
      if (trackWidth === track.clientWidth && stripWidth === strip.offsetWidth) return;
      trackWidth = track.clientWidth;
      stripWidth = strip.offsetWidth;

      const inset = parseFloat(getComputedStyle(track).paddingLeft);
      // Ignore the trailing gutter when all previews already fit at their starting positions.
      const fits = inset + stripWidth <= trackWidth;
      track.style.paddingRight = fits ? "0px" : "";
      track.style.scrollPaddingInline = `${inset}px`;

      const max = track.scrollWidth - trackWidth;
      positions.current = slides.map((slide) => Math.max(0, Math.min(slide.offsetLeft, max)));
      if (fits) {
        settledIndex.current = 0;
        setAnnouncement("");
      }
      setCanScroll(!fits);
      setActiveIndex(settledIndex.current);
      const left = positions.current[settledIndex.current];
      if (track.scrollLeft !== left) track.scrollTo({ left, behavior: "instant" });
    };

    const settle = () => {
      if (track.hasAttribute("data-dragging")) return;
      const index = positions.current.findIndex((left) => Math.abs(left - track.scrollLeft) < 2);
      if (index >= 0) selectSlide(index);
    };
    const debounceSettle = () => {
      clearTimeout(timer);
      timer = setTimeout(settle, 150);
    };

    measure();
    if (saved) {
      if (saved.top !== undefined) {
        window.scrollTo({ top: saved.top, behavior: "instant" });
      } else {
        track.closest("section")?.scrollIntoView({ behavior: "instant", block: "center" });
      }
    }

    const observer = new ResizeObserver(measure);
    observer.observe(track, { box: "border-box" });
    observer.observe(strip, { box: "border-box" });
    const event = "onscrollend" in track ? "scrollend" : "scroll";
    const listener = event === "scrollend" ? settle : debounceSettle;
    track.addEventListener(event, listener, { passive: true });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      track.removeEventListener(event, listener);
    };
  }, [items, selectSlide]);

  function navigate(index: number, behavior: ScrollBehavior = "auto") {
    if (!canScroll || index < 0 || index >= items.length) return;
    setActiveIndex(index);
    trackRef.current?.scrollTo({ left: positions.current[index], behavior });
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!canScroll || event.pointerType !== "mouse" || event.button !== 0 || event.ctrlKey) return;
    const track = event.currentTarget;
    if (!track.contains(event.target as Node)) return;
    drag.current = { id: event.pointerId, x: event.clientX, left: track.scrollLeft };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id || !(event.buttons & 1)) return;
    const track = event.currentTarget;
    const distance = start.x - event.clientX;
    // Keep clicks on the demos and links intact until the mouse actually drags.
    if (!track.hasPointerCapture(start.id)) {
      if (Math.abs(distance) < 5) return;
      track.setPointerCapture(start.id);
      track.dataset.dragging = "";
    }
    track.scrollTo({ left: start.left + distance, behavior: "instant" });
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerId !== drag.current?.id) return;
    drag.current = null;
    const track = event.currentTarget;
    if (!track.hasAttribute("data-dragging")) return;
    const nearest = nearestSlide(positions.current, track.scrollLeft);
    delete track.dataset.dragging;
    selectSlide(nearest);
    track.scrollTo({ left: positions.current[nearest] });
  }

  return (
    <section id="things" aria-labelledby="component-carousel-heading" aria-roledescription="carousel">
      <SectionHeader id="component-carousel-heading" title="And some things just for fun">
        <div
          hidden={items.length === 1}
          className="-my-0.75 flex shrink-0 gap-1 pointer-coarse:-mx-2 pointer-coarse:-my-2.75 pointer-coarse:gap-0"
        >
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction === -1 ? "Previous preview" : "Next preview"}
              aria-controls="component-carousel-track"
              disabled={!canScroll}
              aria-disabled={!canScroll || (direction === -1 ? activeIndex === 0 : activeIndex === items.length - 1)}
              onClick={() => navigate(activeIndex + direction)}
              className="group grid size-7 cursor-pointer place-items-center rounded-md text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 aria-disabled:cursor-default aria-disabled:opacity-30 pointer-coarse:size-11"
            >
              <span className="grid size-7 place-items-center rounded-md border border-neutral-200 group-hover:bg-neutral-100">
                <ArrowLeft className={`size-4 ${direction === 1 ? "rotate-180" : ""}`} />
              </span>
            </button>
          ))}
        </div>
      </SectionHeader>
      <div
        id="component-carousel-track"
        ref={trackRef}
        tabIndex={canScroll ? 0 : undefined}
        role="group"
        aria-label="Component previews"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onPointerLeave={endDrag}
        onDragStart={(event) => event.preventDefault()}
        className={cn(
          "@container mx-[calc((100%-100cqw)/2)] overflow-x-auto overscroll-x-contain px-[calc((100cqw-100%)/2)] scrollbar-none focus-visible:outline-2 focus-visible:outline-offset-4",
          canScroll &&
            "cursor-grab snap-x snap-mandatory select-none motion-safe:scroll-smooth data-dragging:cursor-grabbing data-dragging:snap-none",
        )}
      >
        <div className="relative flex w-max gap-4 pb-2 lg:z-30 lg:bg-background/90 lg:backdrop-blur-xs">
          {items.map((item, index) => (
            <div
              key={item.slug}
              role="group"
              aria-roledescription="slide"
              aria-labelledby={`preview-title-${index}`}
              onFocus={({ currentTarget, target }) => {
                const track = trackRef.current;
                if (!track || !currentTarget.contains(target) || !target.matches(":focus-visible")) return;
                const slide = currentTarget.getBoundingClientRect();
                const viewport = track.getBoundingClientRect();
                if (slide.left < viewport.left - 1 || slide.right > viewport.right + 1) navigate(index, "instant");
              }}
              className="flex w-[min(85cqw,29.75rem)] snap-start flex-col gap-2 sm:w-[min(70cqw,24.5rem)] lg:[&>div]:bg-transparent"
            >
              {item.preview}
              <Link
                href={`/things/${item.slug}`}
                onNavigate={() => {
                  const nearest = nearestSlide(positions.current, trackRef.current?.scrollLeft ?? 0);
                  previewReturn = { slug: items[nearest].slug, top: window.scrollY };
                }}
                className="-my-1 flex min-h-7 items-center gap-0.5 rounded-sm text-sm text-neutral-500 hover:text-neutral-800 focus-visible:text-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-colors"
              >
                <h3 id={`preview-title-${index}`} className="font-normal">
                  {item.title}
                </h3>
                <ChevronRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
            </div>
          ))}
        </div>
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
