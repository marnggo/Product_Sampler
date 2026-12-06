"use client";

import { Play } from "lucide-react";
import { cn } from "@/lib/cn";

// Tiny event bus: keeps sections as Server Components while CTAs reach the client islands.
const openWaitlist = () => window.dispatchEvent(new Event("brevity:waitlist"));
const replay = () => window.dispatchEvent(new Event("brevity:replay"));

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember";

export function WaitlistButton({
  variant = "ember",
  size = "m",
  className,
  children = "Start free",
}: {
  variant?: "ember" | "ghost";
  size?: "m" | "l";
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={openWaitlist}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold transition-[background-color,translate,scale,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]",
        size === "m" ? "h-10 px-5 text-sm" : "h-[52px] px-7 text-sm",
        variant === "ember"
          ? "btn-shine bg-ember text-coal hover:bg-[#ff7d38] hover:shadow-[0_12px_30px_-10px_rgb(255_106_26/0.65)]"
          : "bg-smoke-2 text-chalk hover:bg-[#3a3a3a] hover:shadow-[0_12px_30px_-12px_rgb(0_0_0/0.8)]",
        focus,
        className,
      )}
    >
      {children}
    </button>
  );
}

/** The agency-style rotating badge. Scrolls to the demo and restarts the replay. */
export function WatchBadge({ className }: { className?: string }) {
  return (
    <a href="#demo" onClick={replay} aria-label="Watch the replay" className={cn("group relative grid size-44 place-items-center rounded-full", focus, className)}>
      <svg viewBox="0 0 176 176" aria-hidden className="absolute inset-0 motion-safe:animate-[spin_24s_linear_infinite]">
        <defs>
          <path id="badge-ring" d="M88 88m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" />
        </defs>
        <circle cx="88" cy="88" r="87.5" fill="none" stroke="var(--color-ember)" strokeOpacity=".5" />
        <text className="fill-ash text-[11px] font-medium tracking-[0.3em] uppercase">
          <textPath href="#badge-ring" textLength="470" lengthAdjust="spacing">
            Watch the replay • Watch the replay •
          </textPath>
        </text>
      </svg>
      <span className="grid size-[120px] place-items-center rounded-full bg-smoke transition-[background-color,scale] duration-300 group-hover:scale-[1.06] group-hover:bg-smoke-2 group-active:scale-[0.97]">
        <Play className="size-5 fill-ember text-ember transition-transform duration-300 group-hover:scale-125" aria-hidden />
      </span>
    </a>
  );
}

/** Inline version: ember play circle + label. */
export function WatchLink({ className, label = "Watch the replay" }: { className?: string; label?: string }) {
  return (
    <a href="#demo" onClick={replay} className={cn("group inline-flex items-center gap-3 rounded-full text-[13px] font-medium text-chalk", focus, className)}>
      <span className="grid size-[52px] place-items-center rounded-full border border-ember transition-[background-color,scale] duration-300 group-hover:scale-105 group-hover:bg-ember-soft group-active:scale-95">
        <Play className="size-4 fill-ember text-ember" aria-hidden />
      </span>
      <span className="link-draw">{label}</span>
    </a>
  );
}
