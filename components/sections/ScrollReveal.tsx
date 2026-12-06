"use client";

import { LazyMotion, m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { loadMotionFeatures } from "@/lib/load-motion-features";
import { useRef } from "react";
import { initials } from "@/components/hero/ExtractionView";

const rows = [
  { quote: "Daniel, you own filing that this week.", task: "File the scopes review", owner: "Daniel Reyes", due: "This week" },
  { quote: "I'll loop support in today.", task: "Tell support offline slipped", owner: "Priya Natarajan", due: "Today" },
  { quote: "I'll split the retention dashboard…", task: "Split retention dashboard", owner: "Tom Becker", due: "This week" },
  { quote: "I'll write the Q4 narrative this week.", task: "Write the Q4 narrative", owner: "Maya Okafor", due: "This week" },
];

/** The page's one scroll-linked reveal: spoken commitments resolve into owned tasks as you scroll. */
export function ScrollReveal() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "center 0.5"] });

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <ol ref={ref} className="flex flex-col gap-3">
        {rows.map((row, i) => (
          <Row key={row.owner} row={row} i={i} progress={scrollYProgress} />
        ))}
      </ol>
    </LazyMotion>
  );
}

function Row({ row, i, progress }: { row: (typeof rows)[number]; i: number; progress: MotionValue<number> }) {
  const range = [i * 0.16, i * 0.16 + 0.4];
  // transform + opacity only: composited, no layout work while scrolling. Reduced motion: .reveal is forced visible in globals.css.
  const lineScale = useTransform(progress, range, [0, 1]);
  const chipOpacity = useTransform(progress, range, [0, 1]);
  const chipX = useTransform(progress, range, [-16, 0]);

  return (
    <li className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)] sm:gap-3.5">
      {/* Quotes stay at full opacity: dimmed text fails contrast while it waits to be revealed. */}
      <p className="text-sm leading-[22px] text-ash">&ldquo;{row.quote}&rdquo;</p>
      <m.span aria-hidden style={{ scaleX: lineScale }} className="reveal hidden h-px origin-left bg-ember/60 sm:block" />
      <m.div
        style={{ opacity: chipOpacity, x: chipX }}
        className="reveal flex min-h-[46px] items-center gap-3 rounded-md border border-rule bg-smoke px-3.5 py-2"
      >
        <span aria-hidden className="size-4 shrink-0 rounded border border-ember/70" />
        <span className="min-w-0 flex-1 text-sm leading-5 text-chalk">{row.task}</span>
        <span
          className="grid size-6 shrink-0 place-items-center rounded-full border border-rule bg-smoke-2 text-[10px] font-semibold text-chalk"
          title={row.owner}
        >
          <span aria-hidden>{initials(row.owner)}</span>
          <span className="sr-only">Owner: {row.owner}, due {row.due}</span>
        </span>
      </m.div>
    </li>
  );
}
