import { WaitlistButton, WatchLink } from "@/components/hero/Ctas";

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-rule">
      <div className="frame col py-20 md:py-[130px]">
        <h2 id="cta-title" className="max-w-[16ch] text-[clamp(2.75rem,5.8vw,5.25rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-chalk">
          The next meeting could end with an actual plan.
        </h2>
        <p className="mt-5 text-base leading-[25px] text-ash md:mt-7 md:text-lg md:leading-7">
          First 10 meetings are free. No credit card, and no bot lurking on the call.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-7 md:mt-10">
          <WaitlistButton size="l" />
          <WatchLink className="hidden md:inline-flex" />
        </div>
      </div>
    </section>
  );
}
