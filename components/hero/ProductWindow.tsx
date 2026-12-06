"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { fixtures, type Fixture } from "@/lib/fixtures";
import { buildFrames, seedOf, type Frame } from "@/lib/replay";
import { loadMotionFeatures } from "@/lib/load-motion-features";
import { cn } from "@/lib/cn";
import { ExtractionView, type Status } from "./ExtractionView";

/** Replay-only demo: three sample meetings, deterministic frames, no network. */
export function ProductWindow() {
  const [tab, setTab] = useState(0);
  const [run, setRun] = useState(0);
  const [ready, setReady] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    // First replay waits for idle so it never competes with first paint / LCP.
    const start = () => setReady(true);
    const idle = "requestIdleCallback" in window;
    const id = idle ? requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 200);
    const replay = () => setRun((r) => r + 1);
    window.addEventListener("brevity:replay", replay);
    return () => {
      if (idle) cancelIdleCallback(id);
      else clearTimeout(id);
      window.removeEventListener("brevity:replay", replay);
    };
  }, []);

  const select = (i: number) => {
    setTab(i);
    setRun((r) => r + 1);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const n = fixtures.length;
    const next =
      e.key === "ArrowRight" ? (tab + 1) % n
      : e.key === "ArrowLeft" ? (tab - 1 + n) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? n - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const fixture = fixtures[tab];

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div className="group/win overflow-hidden rounded-xl border border-rule bg-smoke shadow-[0_40px_100px_-40px_rgb(0_0_0/0.7)]">
          <div className="flex h-11 items-center gap-4 border-b border-rule px-4 md:h-12 md:px-[18px]">
            <span aria-hidden className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-2.5 rounded-full bg-rule transition-colors duration-300 group-hover/win:bg-[#4a4a4a]" />
              ))}
            </span>
            <span className="truncate text-xs text-ash">brevity.app/m/{fixture.id}</span>
            <span className="ml-auto hidden shrink-0 text-xs text-ash tabular-nums sm:block">
              {fixture.duration}, {new Set(fixture.transcript.map((u) => u.speaker)).size} speakers
            </span>
          </div>

          <div className="flex h-12 items-center gap-2 border-b border-rule pr-2.5 md:pr-3.5">
            <div role="tablist" aria-label="Sample meetings" className="no-scrollbar flex h-full min-w-0 flex-1 overflow-x-auto px-1 md:px-2" onKeyDown={onKeyDown}>
              {fixtures.map((f, i) => (
                <button
                  key={f.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`pw-tab-${i}`}
                  role="tab"
                  aria-selected={tab === i}
                  aria-controls="pw-panel"
                  tabIndex={tab === i ? 0 : -1}
                  onClick={() => select(i)}
                  className={cn(
                    "relative shrink-0 px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ember",
                    tab === i ? "text-chalk" : "text-ash hover:text-chalk",
                  )}
                >
                  {f.title}
                  {tab === i && <span aria-hidden className="tab-in absolute inset-x-3.5 bottom-0 h-0.5 bg-ember" />}
                </button>
              ))}
            </div>
            <button
              onClick={() => setRun((r) => r + 1)}
              className="group flex size-[30px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-smoke-2 text-xs text-chalk transition-[background-color,scale] hover:bg-[#3a3a3a] active:scale-95 focus-visible:outline-2 focus-visible:outline-ember sm:w-auto sm:px-3"
            >
              <RotateCcw className="size-3.5 text-ash transition-transform duration-500 group-hover:-rotate-[360deg] group-hover:text-ember" aria-hidden />
              <span className="sr-only sm:not-sr-only">Replay</span>
            </button>
          </div>

          {/* Fixed-height body: nothing inside can change the page's layout. */}
          <div role="tabpanel" id="pw-panel" aria-labelledby={`pw-tab-${tab}`} className="h-[860px] md:h-[640px] xl:h-[600px]">
            <ReplayBody key={`${tab}-${run}`} fixture={fixture} playing={ready} />
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

function ReplayBody({ fixture, playing }: { fixture: Fixture; playing: boolean }) {
  const [frame, setFrame] = useState<Frame | null>(null);

  useEffect(() => {
    if (!playing) return;
    const timers = buildFrames(fixture.extraction, seedOf(fixture.id)).map((f) => window.setTimeout(() => setFrame(f), f.at));
    return () => timers.forEach(clearTimeout);
  }, [fixture, playing]);

  const status: Status = frame?.done ? "done" : playing ? "streaming" : "idle";

  return (
    <div className="grid h-full grid-rows-[200px_minmax(0,1fr)] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-1 lg:grid-cols-[420px_minmax(0,1fr)]">
      <div className="relative overflow-hidden border-b border-rule md:border-r md:border-b-0">
        <div
          tabIndex={0}
          aria-label={`Transcript: ${fixture.title}`}
          className="h-full overflow-y-auto p-[18px] md:p-6 [scrollbar-color:var(--color-rule)_transparent] [scrollbar-width:thin] [mask-image:linear-gradient(#000_78%,transparent)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ember"
        >
          <p className="mb-[18px] text-[13px] font-medium text-chalk">Transcript</p>
          <ol className="flex flex-col gap-4">
            {fixture.transcript.map((u) => (
              <li key={u.t}>
                <p className="mb-1 text-xs">
                  <span className="text-ember tabular-nums">{u.t}</span> <span className="font-medium text-chalk">{u.speaker.split(" ")[0]}</span>
                </p>
                <p className="text-sm leading-[22px] text-ash">{u.text}</p>
              </li>
            ))}
          </ol>
        </div>
        {status === "streaming" && (
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-ember/[0.06] to-transparent motion-safe:animate-[scan_2.4s_linear_infinite] motion-reduce:hidden" />
        )}
      </div>
      <ExtractionView partial={frame?.partial ?? {}} status={status} channel={fixture.channel} />
    </div>
  );
}
