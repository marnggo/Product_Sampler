"use client";

import { LazyMotion, m } from "framer-motion";
import { useState } from "react";
import { loadMotionFeatures } from "@/lib/load-motion-features";
import { WaitlistButton } from "@/components/hero/Ctas";
import { cn } from "@/lib/cn";

type Period = "monthly" | "annual";

const tiers = [
  { name: "Starter", blurb: "For kicking the tires on a few meetings.", price: { monthly: 0, annual: 0 }, cta: "Start free", features: ["10 meetings a month", "Summary and action items", "Copy to clipboard"] },
  { name: "Pro", blurb: "For whoever runs the meeting.", price: { monthly: 12, annual: 10 }, cta: "Start 14-day trial", featured: true, features: ["Unlimited meetings", "Slack dispatch", "Edit before dispatch", "Calendar sync"] },
  { name: "Team", blurb: "For teams that ship together.", price: { monthly: 24, annual: 20 }, cta: "Talk to sales", features: ["Everything in Pro", "Channel routing rules", "SAML SSO", "Retention controls", "Admin analytics"] },
];

export function PricingPlans() {
  const [period, setPeriod] = useState<Period>("annual");

  return (
    <>
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <p className="text-base text-ash md:text-lg">Priced per person, not per meeting.</p>
        {/* Native radios: arrow keys, labels and screen-reader semantics for free. */}
        <fieldset className="inline-flex shrink-0 rounded-full bg-smoke p-1">
          <legend className="sr-only">Billing period</legend>
          {(["monthly", "annual"] as const).map((p) => (
            <label
              key={p}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-4 text-[13px] font-medium text-ash transition-colors has-[:checked]:bg-smoke-2 has-[:checked]:text-chalk has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ember"
            >
              <input type="radio" name="billing" value={p} checked={period === p} onChange={() => setPeriod(p)} className="sr-only" />
              {p === "monthly" ? "Monthly" : "Annual"}
              {p === "annual" && <span className="text-xs text-ember">2 months free</span>}
            </label>
          ))}
        </fieldset>
      </div>

      <LazyMotion features={loadMotionFeatures} strict>
        <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-5">
          {tiers.map((t) => {
            const price = t.price[period];
            return (
              <li
                key={t.name}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
                className={cn(
                  "spot flex flex-col bg-smoke outline outline-1 -outline-offset-1 transition-[translate,outline-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]",
                  t.featured ? "outline-ember/40 hover:outline-ember/80" : "outline-transparent hover:outline-rule",
                )}
              >
                <div aria-hidden className={cn("h-1", t.featured ? "bg-gradient-to-r from-[#ff8a3d] to-ember-deep" : "bg-rule")} />
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex h-[26px] items-center justify-between">
                    <h3 className="text-[13px] font-medium text-chalk">{t.name}</h3>
                    {t.featured && <span className="rounded-full bg-ember-soft px-2.5 py-0.5 text-xs text-ember">Most popular</span>}
                  </div>
                  <p className="mt-1.5 text-sm leading-[22px] text-ash">{t.blurb}</p>

                  {/* Fixed-width digits + always-rendered billing line: the toggle never changes card size. */}
                  <p className="mt-6 flex h-[52px] items-center gap-2.5 md:mt-7">
                    <span className="font-display text-[44px] leading-[52px] font-bold tracking-[-0.03em] text-chalk tabular-nums">
                      $
                      <m.span
                        key={price}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 32 }}
                        className="inline-block min-w-[1.3ch]"
                      >
                        {price}
                      </m.span>
                    </span>
                    <span className="text-xs leading-4 text-ash">
                      {price ? (
                        <>
                          per user
                          <br />
                          per month
                        </>
                      ) : (
                        "forever"
                      )}
                    </span>
                  </p>
                  <p className={cn("h-4 text-xs text-ash tabular-nums", (period === "monthly" || !price) && "invisible")}>Billed ${price * 12} yearly per user</p>

                  <WaitlistButton variant={t.featured ? "ember" : "ghost"} className="mt-6 w-full">
                    {t.cta}
                  </WaitlistButton>

                  <ul className="mt-6 flex flex-col gap-3 border-t border-rule pt-5">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-ash">
                        <span aria-hidden className="size-[5px] shrink-0 rounded-full bg-ember" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </LazyMotion>
    </>
  );
}
