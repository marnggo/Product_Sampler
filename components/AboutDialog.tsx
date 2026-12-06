"use client";

import { Info, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

const openAbout = () => window.dispatchEvent(new Event("brevity:about"));
// Starts the hero intro (globals.css) and restarts the demo so it plays in view.
// Runs once per page load, so reopening the pill later doesn't restart the demo.
let entered = false;
const enter = () => {
  if (entered) return;
  entered = true;
  document.documentElement.dataset.intro = "play";
  window.dispatchEvent(new Event("brevity:replay"));
};
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember";

// What the page does on purpose, so a visitor can see the reasoning behind the craft.
const principles = [
  ["Show before asking", "The demo proves the product in the first screen, before any button asks for an email."],
  ["One story, start to finish", "The same Q4 meeting carries the hero, the demo and the examples, so nothing has to be learned twice."],
  ["Anchored pricing", "A highlighted middle plan, and annual savings framed as two free months rather than a percentage."],
  ["A small first step", "One field, no card, and the usual objections answered in the FAQ before turning into a reason to leave."],
  ["Nothing jumps", "Every streaming and animated area has a fixed size, and motion follows the reduced-motion setting."],
];

/** Disclaimer: native <dialog>, same pattern as the waitlist. Opened by the corner pill or the footer note. */
export function AboutDialog() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => dialog.current?.showModal();
    window.addEventListener("brevity:about", open);
    // Entry screen: on every visit, before the page. The intro plays when it's dismissed.
    open();
    return () => window.removeEventListener("brevity:about", open);
  }, []);


  return (
    <>
      <button
        type="button"
        onClick={openAbout}
        className={cn(
          "fixed right-4 bottom-4 z-40 inline-flex h-9 items-center gap-2 rounded-full border border-rule bg-smoke/90 pr-4 pl-3 text-xs font-medium text-chalk shadow-[0_12px_30px_-10px_rgb(0_0_0/0.8)] backdrop-blur transition-[border-color,translate] hover:-translate-y-0.5 hover:border-ember active:translate-y-0 md:right-6 md:bottom-6",
          focus,
        )}
      >
        <Info className="size-3.5 text-ember" aria-hidden />
        Concept piece
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="about-title"
        onClose={enter}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="modal m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[560px] rounded-2xl border border-rule bg-smoke p-0 text-chalk shadow-[0_40px_100px_-20px_rgb(0_0_0/0.7)]"
      >
        <div className="relative p-7 md:p-9">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close"
            className={cn("absolute top-5 right-5 grid size-9 place-items-center rounded-full border border-rule text-ash transition-colors hover:text-chalk", focus)}
          >
            <X className="size-4" aria-hidden />
          </button>

          <h2 id="about-title" className="max-w-[16ch] text-2xl leading-8 font-semibold tracking-[-0.01em] md:text-[28px] md:leading-[34px]">
            Quick thing: Brevity isn&rsquo;t real.
          </h2>
          <p className="mt-3 text-sm leading-[22px] text-ash md:text-base md:leading-[25px]">
            Just a made-up landing page, built to show off art direction, interaction design and front-end engineering. The consumer psychology and UX
            thinking are real, though, same as a proper launch. Nothing&rsquo;s for sale, and the demo never leaves the browser.
          </p>

          <ul className="mt-7 flex flex-col gap-4 border-t border-rule pt-6">
            {principles.map(([title, body]) => (
              <li key={title} className="flex gap-3">
                <span aria-hidden className="mt-2 size-[5px] shrink-0 rounded-full bg-ember" />
                <p className="text-sm leading-[22px] text-ash">
                  <span className="font-medium text-chalk">{title}.</span> {body}
                </p>
              </li>
            ))}
          </ul>

          <button
            type="button"
            autoFocus
            onClick={() => dialog.current?.close()}
            className={cn("btn-shine mt-8 h-[52px] w-full rounded-full bg-ember text-sm font-semibold text-coal transition-[background-color,scale] hover:bg-[#ff7d38] active:scale-[0.98]", focus)}
          >
            Enter the site
          </button>
        </div>
      </dialog>
    </>
  );
}

/** Inline trigger for the footer note. */
export function AboutLink({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={openAbout}
      className={cn("inline-flex w-fit items-center gap-2 rounded-2xl border border-rule px-3.5 py-2 text-left text-xs text-ash transition-colors hover:border-ember hover:text-chalk md:rounded-full md:py-1", focus)}
    >
      {children}
    </button>
  );
}
