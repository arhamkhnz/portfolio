"use client";

import { useEffect, useRef, useState } from "react";

const pieces = [{ title: "Simple block" }, { title: "Another block" }];

function getSlidePosition(track: HTMLDivElement, slide: HTMLElement) {
  const inset = parseFloat(getComputedStyle(track).paddingLeft);
  return Math.max(0, Math.min(slide.offsetLeft - inset, track.scrollWidth - track.clientWidth));
}

export default function BitsAndPiecesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pendingIndex = useRef<number | null>(null);
  const [position, setPosition] = useState({ previous: false, next: true });
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollTo({ left: 0, behavior: "instant" });

    let timer: ReturnType<typeof setTimeout>;
    let lastIndex = 0;
    const update = () => {
      track.style.scrollPaddingInline = getComputedStyle(track).paddingLeft;
      setPosition({
        previous: track.scrollLeft > 1,
        next: track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
      });
    };
    const settle = () => {
      const index = Array.from(track.children).findIndex(
        (slide) => Math.abs(getSlidePosition(track, slide as HTMLElement) - track.scrollLeft) < 2,
      );
      if (index >= 0 && index !== lastIndex) {
        setAnnouncement(`${pieces[index].title}, ${index + 1} of ${pieces.length}`);
        lastIndex = index;
      }
      pendingIndex.current = null;
      update();
    };
    const nativeScrollEnd = "onscrollend" in track;
    const onScroll = () => {
      update();
      if (!nativeScrollEnd) {
        clearTimeout(timer);
        timer = setTimeout(settle, 150);
      }
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", onScroll, { passive: true });
    if (nativeScrollEnd) track.addEventListener("scrollend", settle);
    update();

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("scrollend", settle);
    };
  }, []);

  function navigate(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track || (direction === -1 ? !position.previous : !position.next)) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const nearest = slides.reduce(
      (closest, slide, index) =>
        Math.abs(getSlidePosition(track, slide) - track.scrollLeft) <
        Math.abs(getSlidePosition(track, slides[closest]) - track.scrollLeft)
          ? index
          : closest,
      0,
    );
    const index = Math.max(0, Math.min(slides.length - 1, (pendingIndex.current ?? nearest) + direction));
    pendingIndex.current = index;
    track.scrollTo({ left: getSlidePosition(track, slides[index]) });
  }

  return (
    <section
      aria-labelledby="bits-heading"
      aria-roledescription="carousel"
      className="[--preview-width:min(85cqw,29.75rem)] sm:[--preview-width:min(70cqw,24.5rem)]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-neutral-200 pb-2">
        <h2 id="bits-heading" className="text-base leading-relaxed font-normal text-neutral-500">
          Bits &amp; Pieces
        </h2>
        <div className="flex gap-1">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction === -1 ? "Previous preview" : "Next preview"}
              aria-controls="bits-previews"
              aria-disabled={direction === -1 ? !position.previous : !position.next}
              onClick={() => navigate(direction)}
              className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-neutral-200 text-neutral-600 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 aria-disabled:cursor-default aria-disabled:opacity-30"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`size-4 ${direction === 1 ? "rotate-180" : ""}`}
                aria-hidden="true"
              >
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div
        id="bits-previews"
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Component previews"
        className="relative mx-[calc((100%-100cqw)/2)] mt-4 flex w-[100cqw] snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[calc((100cqw-100%)/2)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-safe:scroll-smooth focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {pieces.map((piece, index) => (
          <div
            key={piece.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${pieces.length}`}
            className="flex basis-(--preview-width) shrink-0 snap-start flex-col gap-3"
          >
            <div className="flex aspect-square items-center justify-center rounded-lg border border-neutral-200 bg-neutral-100 p-6">
              <div className="flex h-24 w-40 items-center justify-center rounded-lg border border-neutral-200 bg-white text-sm text-neutral-500 shadow-xs">
                Simple block
              </div>
            </div>
            <h3 className="text-sm font-normal text-neutral-500">{piece.title}</h3>
          </div>
        ))}
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
