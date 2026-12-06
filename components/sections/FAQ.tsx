import { Plus } from "lucide-react";
import { Knockout } from "@/components/Knockout";

const faqs = [
  {
    q: "Is Brevity a real product?",
    a: "Nope. Brevity is made up, a design engineering showcase. The demo above replays three sample meetings right in the browser, and nothing goes to a server.",
  },
  {
    q: "Which meeting tools work with Brevity?",
    a: "Anything that spits out a transcript. Zoom, Google Meet, Teams exports, even plain text. Speaker labels help with owners, but aren't required.",
  },
  {
    q: "How does Brevity figure out who owns a task?",
    a: "By listening for who volunteered (“I'll take it”), who got asked (“Daniel, you own this”) and who agreed. If nobody actually committed, the task stays unassigned. A guess would be worse.",
  },
  {
    q: "Can the summary be edited before posting to Slack?",
    a: "Yep. Dispatch can run automatically or wait for review. Whatever edits get made are what gets posted, and the original extraction stays attached, just in case.",
  },
  {
    q: "What happens to the transcripts?",
    a: "Kept for 30 days by default, so an extraction can be re-run. Team admins can drop retention all the way to zero. And transcripts never train models. Ever.",
  },
];

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-4 border-t border-rule">
      <div className="frame col pt-10 pb-20 md:pt-12 md:pb-[130px]">
        <h2 id="faq-title" className="sr-only">
          Frequently asked questions
        </h2>
        <Knockout word="FAQ" className="w-[58%] max-w-[470px]" />
        {/* Native <details>: keyboard, state and semantics with zero JS; the open animation is CSS (globals.css). */}
        <div className="faq mt-6 border-t border-rule md:mt-8">
          {faqs.map(({ q, a }, i) => (
            <details key={q} open={i === 0} className="group border-b border-rule">
              <summary className="group/q flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg leading-6 font-medium text-chalk focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember md:py-[26px] md:text-[22px] md:leading-7 [&::-webkit-details-marker]:hidden">
                <span className="transition-[translate,color] duration-300 group-hover/q:translate-x-1.5 group-hover/q:text-white">{q}</span>
                <Plus className="size-5 shrink-0 text-ember transition-transform duration-300 group-hover/q:scale-125 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-[620px] pb-7 text-base leading-[25px] text-ash">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
