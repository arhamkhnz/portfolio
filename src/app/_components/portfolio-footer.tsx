"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";

import { socialLinks } from "@/config/social-links";

const repository = `${socialLinks.github}/portfolio`;
const questions = [
  { id: "stack", label: "What's your tech stack?" },
  { id: "steal", label: "Can I steal this website?" },
] as const;

type Answer = (typeof questions)[number]["id"] | "tools" | null;

function scrollToContact(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const contact = document.getElementById("contact");
  if (!contact) return;

  event.preventDefault();
  contact.removeAttribute("data-highlight");
  contact.focus({ preventScroll: true });

  let timer: number;
  function afterScroll() {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      window.removeEventListener("scroll", afterScroll);
      contact?.setAttribute("data-highlight", "");
    }, 100);
  }

  window.addEventListener("scroll", afterScroll, { passive: true });
  contact.scrollIntoView({ block: "end" });
  afterScroll();
}

export default function PortfolioFooter() {
  const [answer, setAnswer] = useState<Answer>(null);
  const footer = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const selected = answer === "tools" ? "stack" : answer;

  useEffect(() => {
    if (answer) footer.current?.scrollIntoView({ block: "nearest" });
  }, [answer]);

  return (
    <footer
      ref={footer}
      id="portfolio-footer"
      className="mt-8 scroll-mb-16 border-t border-neutral-200/70 pt-4 text-[15px] leading-6 text-pretty text-neutral-800 sm:mt-10"
    >
      <p>
        You made it this far.{" "}
        <a href="#contact" onClick={scrollToContact}>
          Wanna talk?
        </a>{" "}
        Or maybe you&apos;re wondering…
      </p>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-3 text-sm">
        {questions.map(({ id, label }) => (
          <button
            key={id}
            ref={id === "stack" ? trigger : undefined}
            type="button"
            aria-expanded={selected === id}
            aria-controls="footer-answer"
            onClick={() => setAnswer(selected === id ? null : id)}
            className="relative cursor-pointer text-neutral-600 hover:text-neutral-900 focus-visible:outline-offset-4 aria-expanded:text-neutral-900 pointer-coarse:after:absolute pointer-coarse:after:-inset-y-1.5 pointer-coarse:after:inset-x-0"
          >
            {label}
          </button>
        ))}
      </div>
      <div id="footer-answer" aria-live="polite" className="mt-3 flex flex-col items-start gap-2 empty:mt-0">
        {answer === "stack" && (
          <>
            <p>Really? You came all this way for my package.json?</p>
            <button
              type="button"
              className="cursor-pointer focus-visible:outline-offset-2"
              onClick={() => {
                trigger.current?.focus({ preventScroll: true });
                setAnswer("tools");
              }}
            >
              Yeah, show me
            </button>
          </>
        )}
        {answer === "tools" && (
          <>
            <p>
              For this site? Next.js, TypeScript and Tailwind CSS. I use Motion and Base UI for the interactions and
              MDX for the component docs.
            </p>
            <a href={`${repository}/blob/main/package.json`} target="_blank" rel="noopener">
              Here&apos;s the actual package.json
            </a>
          </>
        )}
        {answer === "steal" && (
          <>
            <p>
              Sure.{" "}
              <a href={repository} target="_blank" rel="noopener">
                Grab the code on GitHub
              </a>{" "}
              and keep the{" "}
              <a href={`${repository}/blob/main/LICENSE`} target="_blank" rel="noopener">
                MIT license
              </a>{" "}
              with it.
            </p>
            <p>Bring your own childhood photo, though.</p>
          </>
        )}
      </div>
    </footer>
  );
}
