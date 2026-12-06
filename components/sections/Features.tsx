import { cn } from "@/lib/cn";
import { StackCards } from "./StackCards";

const tasks = ["File the scopes review", "Write the Q4 narrative"];

const tiles = [
  {
    title: "Decisions, not minutes",
    body: "Two sentences. What got decided, and why. That's the whole thing.",
    art: (
      <p className="max-w-[34ch] p-[22px] text-[15px] leading-6 text-chalk/80 md:p-10 md:text-lg md:leading-7">
        Q4 commits to <span className="hl">calendar sync and Dispatch v2</span>. Offline mode moves to Q1, because sync conflicts would eat the quarter.
      </p>
    ),
  },
  {
    title: "Every task has an owner",
    body: "Whoever volunteered gets the task. No more orphaned to-dos.",
    hot: true,
    art: (
      <div className="flex p-[22px] md:p-10">
        {["DR", "PN", "TB", "MO"].map((who, i) => (
          <span
            key={who}
            style={{ "--i": i } as React.CSSProperties}
            className="bob -mr-3 grid size-14 place-items-center rounded-full border-[3px] border-ember bg-coal text-sm font-semibold text-chalk md:size-[70px] md:text-base"
          >
            {who}
          </span>
        ))}
      </div>
    ),
  },
  {
    title: "Dispatched where work happens",
    body: "The summary and checklist land in the right Slack channel, not in a doc nobody opens.",
    art: (
      <div className="m-[22px] flex w-full max-w-xs flex-col gap-2.5 rounded-[10px] bg-smoke-2 p-5 text-[13px] md:m-10">
        <span className="font-semibold text-ember">#product-sync</span>
        <span className="leading-5 text-chalk/80">Q4: calendar sync and Dispatch v2.</span>
        {tasks.map((t, i) => (
          <span key={t} className="flex items-center gap-2 text-ash">
            <span style={{ "--i": i } as React.CSSProperties} className="tick size-3 shrink-0 rounded-[3px] border border-ember/70" />
            {t}
          </span>
        ))}
      </div>
    ),
  },
  {
    title: "Replays right in the browser",
    body: "Three sample meetings, instantly. Nothing gets sent to a server.",
    art: (
      // A waveform with a playhead: the part already "played" is ember.
      <div className="eq flex h-[150px] items-end gap-1.5 px-[22px] md:h-[200px] md:px-10">
        {[40, 70, 55, 120, 90, 150, 110, 80, 130, 160, 100, 60, 90, 70].map((h, i) => (
          <span key={i} className={cn("w-2 shrink-0 rounded-full", i < 6 ? "bg-ember/80" : "bg-chalk/20")} style={{ height: `${(h / 160) * 100}%`, "--i": i } as React.CSSProperties} />
        ))}
      </div>
    ),
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="frame col scroll-mt-8 pb-[72px] md:pb-[110px]">
      <h2 id="features-title" className="mb-8 max-w-[18ch] text-2xl leading-[30px] font-semibold tracking-[-0.01em] text-chalk md:mb-12 md:text-[2rem] md:leading-9">
        From transcript to shipped, in one pass.
      </h2>
      <StackCards>
        {tiles.map((t) => (
          <article
            key={t.title}
            className={cn(
              "feature grid h-[420px] grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-2xl border shadow-[0_-24px_60px_-30px_rgb(0_0_0/0.9)] md:h-[360px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:grid-rows-1",
              t.hot ? "border-ember bg-ember" : "border-rule bg-smoke",
            )}
          >
            <div className="flex flex-col justify-end p-[22px] md:order-1 md:p-10">
              <h3 className={cn("text-2xl leading-[30px] font-semibold tracking-[-0.01em] md:text-[2rem] md:leading-9", t.hot ? "text-coal" : "text-chalk")}>{t.title}</h3>
              <p className={cn("mt-2 max-w-[36ch] text-sm leading-[22px] md:text-base md:leading-[25px]", t.hot ? "text-coal/80" : "text-ash")}>{t.body}</p>
            </div>
            <div aria-hidden className="flex items-center md:order-2 md:justify-center">
              {t.art}
            </div>
          </article>
        ))}
      </StackCards>
    </section>
  );
}
