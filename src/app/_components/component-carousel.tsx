"use client";

import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

import { ArrowLeft } from "@keyline-icons/react/icons/arrow-left";
import { ChevronRight } from "@keyline-icons/react/icons/chevron-right";
import Link from "next/link";

import SectionHeader from "./section-header";

type CarouselItem = { slug: string; title: string; preview: ReactNode };

let lastPreview: { hash: string; top: number } | undefined;

export default function ComponentCarousel({ items }: { items: CarouselItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const positions = useRef<number[]>([]);
  const [canScroll, setCanScroll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const slides = Array.from(track.children) as HTMLElement[];
    const last = slides[slides.length - 1];
    if (!last) return;
    const target = slides.find((slide) => `#${slide.id}` === window.location.hash);
    let settledIndex = target ? slides.indexOf(target) : 0;
    let timer: ReturnType<typeof setTimeout>;

    const measure = () => {
      const inset = parseFloat(getComputedStyle(track).paddingLeft);
      // Ignore the trailing gutter when all previews already fit at their starting positions.
      const fits = last.offsetLeft + last.offsetWidth <= track.clientWidth;
      track.style.paddingRight = fits ? "0px" : "";
      track.style.scrollPaddingInline = `${inset}px`;

      const max = track.scrollWidth - track.clientWidth;
      positions.current = slides.map((slide) => Math.max(0, Math.min(slide.offsetLeft - inset, max)));
      if (fits) {
        settledIndex = 0;
        setAnnouncement("");
      }
      setCanScroll(!fits);
      setActiveIndex(settledIndex);
      track.scrollTo({ left: positions.current[settledIndex], behavior: "instant" });
    };

    const settle = () => {
      const index = positions.current.findIndex((left) => Math.abs(left - track.scrollLeft) < 2);
      if (index < 0) return;
      setActiveIndex(index);
      if (index !== settledIndex) {
        if (window.location.hash === `#${slides[settledIndex].id}`) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        setAnnouncement(`${items[index].title}, ${index + 1} of ${items.length}`);
        settledIndex = index;
      }
    };
    const debounceSettle = () => {
      clearTimeout(timer);
      timer = setTimeout(settle, 150);
    };

    if (target) {
      measure();
      if (lastPreview?.hash === window.location.hash) {
        window.scrollTo({ top: lastPreview.top, behavior: "instant" });
      } else {
        target.scrollIntoView({ behavior: "instant", block: "nearest" });
      }
    }

    const observer = new ResizeObserver(measure);
    observer.observe(track, { box: "border-box" });
    observer.observe(slides[0], { box: "border-box" });
    const event = "onscrollend" in track ? "scrollend" : "scroll";
    const listener = event === "scrollend" ? settle : debounceSettle;
    track.addEventListener(event, listener, { passive: true });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      track.removeEventListener(event, listener);
    };
  }, [items]);

  function navigate(index: number, behavior: ScrollBehavior = "auto") {
    if (!canScroll || index < 0 || index >= items.length) return;
    setActiveIndex(index);
    trackRef.current?.scrollTo({ left: positions.current[index], behavior });
  }

  return (
    <section
      aria-labelledby="component-carousel-heading"
      aria-roledescription="carousel"
      className="[--preview-width:min(85cqw,29.75rem)] sm:[--preview-width:min(70cqw,24.5rem)]"
    >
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
        className="relative mx-[calc((100%-100cqw)/2)] flex w-[100cqw] snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[calc((100cqw-100%)/2)] pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden motion-safe:scroll-smooth focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {items.map((item, index) => (
          <div
            key={item.slug}
            id={`preview-${item.slug}`}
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
            className="flex basis-(--preview-width) shrink-0 snap-start flex-col gap-2"
          >
            {item.preview}
            <Link
              href={`/things/${item.slug}`}
              onNavigate={() => {
                lastPreview = { hash: `#preview-${item.slug}`, top: window.scrollY };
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
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
