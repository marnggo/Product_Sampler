import { Fragment } from "react";

// Counts come from the Q4 roadmap sample the demo opens on.
const outputs: [string, number][] = [
  ["Decisions", 2],
  ["Owners", 4],
  ["Tasks", 5],
  ["Deadlines", 3],
  ["One Slack post", 1],
];

const preview = [
  ["File the scopes review", "DR"],
  ["Write the Q4 narrative", "MO"],
  ["Tell support today", "PN"],
];

export function SlashList() {
  return (
    <section aria-labelledby="outputs-title" className="frame col pt-16 pb-10 md:pt-[110px] md:pb-[72px]">
      <h2 id="outputs-title" className="text-[13px] font-medium text-ash">
        What one meeting turns into
      </h2>
      <div className="relative mt-4 md:mt-6">
        <ul className="scroll-words text-[clamp(1.875rem,4.2vw,3.75rem)] leading-[1.15] font-light tracking-[-0.02em] uppercase xl:pr-72">
          {outputs.map(([word, n], i) => (
            <Fragment key={word}>
              <li style={{ "--i": 2 * i } as React.CSSProperties} className={word === "Tasks" ? "inline whitespace-nowrap text-ember" : "inline whitespace-nowrap text-chalk"}>
                {word}
                <sup className="ml-0.5 align-super text-[0.25em] font-medium tracking-normal text-ash">{n}</sup>
              </li>
              {i < outputs.length - 1 && (
                <li aria-hidden style={{ "--i": 2 * i + 1 } as React.CSSProperties} className="mx-[0.3em] inline text-ash">
                  /
                </li>
              )}
            </Fragment>
          ))}
        </ul>
        {/* Pinned to the content edge, not to the word: it can never push past the viewport. */}
        <div aria-hidden className="absolute top-1 right-0 hidden w-60 -rotate-3 flex-col gap-2.5 rounded-sm bg-[#ececec] p-4 text-xs font-medium text-coal shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8)] xl:flex">
          {preview.map(([t, who]) => (
            <span key={t} className="flex items-center gap-2.5">
              <span className="size-3.5 shrink-0 rounded-[3px] border-[1.5px] border-ember-deep" />
              <span className="flex-1">{t}</span>
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-coal text-[9px] font-semibold text-chalk">{who}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
