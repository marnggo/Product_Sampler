import type { ReactNode } from "react";
import { KNOCKOUT, type KnockoutWord } from "@/lib/knockout-paths";
import { fixtures } from "@/lib/fixtures";
import { cn } from "@/lib/cn";

// The brand is literally made of the raw material: a real sample transcript fills the letters.
const texture = fixtures[0].transcript.map((u) => `${u.speaker.split(" ")[0]}: ${u.text}`).join(" ");

/** Decorative knockout word. Server-rendered, aspect-ratio locked (no CLS), letters come from SVG outlines. */
export function Knockout({ word, className, children }: { word: KnockoutWord; className?: string; children?: ReactNode }) {
  const [w, h, d] = KNOCKOUT[word];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d}"/></svg>`;
  const mask = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return (
    <div aria-hidden className={cn("knockout", className)} style={{ aspectRatio: `${w} / ${h}`, maskImage: mask, WebkitMaskImage: mask }}>
      {children}
      <p className="knockout-texture">{texture.repeat(3)}</p>
    </div>
  );
}
