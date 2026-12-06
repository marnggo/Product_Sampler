import { Knockout } from "@/components/Knockout";
import { EmberCanvas } from "./EmberCanvas";
import { ProductWindow } from "./ProductWindow";
import { WaitlistButton, WatchBadge, WatchLink } from "./Ctas";

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-display text-base font-bold tracking-[-0.02em] text-chalk">
      <svg width="22" height="22" viewBox="0 0 20 20" aria-hidden className="logo-mark">
        <rect x="2" y="4" width="16" height="2.5" rx="1.25" fill="currentColor" opacity=".4" />
        <rect x="2" y="8.75" width="11" height="2.5" rx="1.25" fill="currentColor" opacity=".7" />
        <rect x="2" y="13.5" width="6" height="2.5" rx="1.25" fill="var(--color-ember)" />
      </svg>
      Brevity
    </span>
  );
}

const nav = [
  ["Demo", "#demo"],
  ["How Brevity works", "#features"],
  ["Pricing", "#pricing"],
  ["FAQ", "#faq"],
];

export function Hero() {
  return (
    <>
      <header className="frame flex h-[68px] items-center justify-between px-5 md:h-20 md:px-[var(--gr)]">
        <a href="#top" aria-label="Brevity home, back to top" className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember">
          <Logo />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="group flex items-center gap-2 text-[13px] font-medium text-chalk transition-colors hover:text-ember">
              <span aria-hidden className="size-1 rounded-full bg-ember transition-transform duration-300 group-hover:scale-150" />
              <span className="link-draw">{label}</span>
            </a>
          ))}
        </nav>
        <WaitlistButton />
      </header>

      <section id="top" aria-labelledby="hero-title" className="frame">
        <div className="px-5 pt-3 md:px-[var(--gr)] md:pt-4">
          <Knockout word="BRIEF" className="knockout-intro">
            <EmberCanvas />
          </Knockout>
        </div>

        <div className="col flex items-center justify-between gap-10 pt-6 md:pt-8">
          <div>
            {/* LCP element: server-rendered, deliberately not animated. */}
            <h1 id="hero-title" className="text-[clamp(2.75rem,5.8vw,5.25rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-chalk">
              <span data-enter="lcp" className="block">
                Every meeting,
              </span>
              <span data-enter="lcp" style={{ "--d": 1 } as React.CSSProperties} className="block">
                cut to what ships.
              </span>
            </h1>
            <p data-enter style={{ "--d": 3 } as React.CSSProperties} className="mt-5 max-w-[470px] text-base leading-[25px] text-ash md:mt-6 md:text-lg md:leading-7">
              Brevity reads the transcript and hands back two lines of summary, a task list with actual owners, and a Slack post. Done before the
              room&rsquo;s even empty.
            </p>
            <div data-enter style={{ "--d": 4 } as React.CSSProperties} className="mt-7 flex items-center gap-[18px] md:mt-8">
              <WaitlistButton size="l" />
              <WatchLink className="md:hidden" label="Watch the replay" />
            </div>
          </div>
          <div data-enter style={{ "--d": 5 } as React.CSSProperties} className="mr-[5.5rem] hidden shrink-0 md:block">
            <WatchBadge />
          </div>
        </div>
        <div className="mt-10 ml-[var(--gl)] h-px bg-rule md:mt-11" />
      </section>

      <section id="demo" aria-label="Live demo" className="frame col scroll-mt-4 pt-10 pb-20 md:pt-[72px] md:pb-[110px]">
        <div className="mb-4 flex items-end justify-between gap-4 md:mb-6">
          <p className="text-[13px] font-medium text-chalk">Live demo</p>
          <p className="hidden text-sm text-ash sm:block">Three sample meetings, replayed right here in the browser.</p>
        </div>
        <ProductWindow />
      </section>
    </>
  );
}
