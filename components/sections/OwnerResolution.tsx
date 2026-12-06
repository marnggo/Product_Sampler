import { ScrollReveal } from "./ScrollReveal";

export function OwnerResolution() {
  return (
    <section aria-labelledby="owners-title" className="frame col flex flex-col gap-10 pb-20 lg:pb-[130px] xl:flex-row xl:gap-14">
      <div className="max-w-[560px] xl:w-[360px] xl:shrink-0">
        <p className="text-[13px] font-medium text-ember">Owner resolution</p>
        <h2 id="owners-title" className="mt-3.5 text-[2rem] leading-9 font-semibold tracking-[-0.02em] text-chalk">
          &ldquo;I&rsquo;ll do it&rdquo; becomes a task with a name attached.
        </h2>
        <p className="mt-3.5 text-sm leading-[22px] text-ash">
          Brevity tracks who volunteered, who got asked, and who said yes. So the checklist shows real commitments, not just whoever talked the most.
        </p>
      </div>
      <div className="min-w-0 flex-1">
        <ScrollReveal />
      </div>
    </section>
  );
}
