"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";

import { socialLinks } from "@/config/social-links";

import TechStack from "./tech-stack";

const repository = `${socialLinks.github}/portfolio`;
const questions = [
  { id: "stack", label: "What do you build with?" },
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

  function closeStack() {
    trigger.current?.focus({ preventScroll: true });
    setAnswer(null);
  }

  return (
    <footer
      ref={footer}
      id="portfolio-footer"
      className={`mt-8 border-t border-neutral-200/70 pt-4 text-[15px] leading-6 text-pretty text-neutral-800 sm:mt-10 ${answer === "tools" ? "pb-4 lg:pb-16" : "pb-16"}`}
    >
      <p>
        You made it this far.{" "}
        <a href="#contact" onClick={scrollToContact}>
          Wanna talk?
        </a>{" "}
        Or maybe you&apos;re wondering…
      </p>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-3">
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
      <div id="footer-answer" aria-live="polite" className="mt-2 flex flex-col items-start gap-2 empty:mt-0">
        {answer === "stack" && (
          <>
            <p>Really? You came all this way for my package.json? How much time have you got?</p>
            <button
              type="button"
              className="cursor-pointer focus-visible:outline-offset-2"
              onClick={() => {
                trigger.current?.focus({ preventScroll: true });
                setAnswer("tools");
              }}
            >
              Plenty. Show me.
            </button>
          </>
        )}
        {answer === "tools" && <TechStack onClose={closeStack} />}
        {answer === "steal" && (
          <>
            <p>
              Sure.{" "}
              <a href={repository} target="_blank" rel="noopener">
                Grab the code on GitHub
              </a>
              .
            </p>
            <p>You didn’t have to scroll this far to ask.</p>
          </>
        )}
      </div>
    </footer>
  );
}
