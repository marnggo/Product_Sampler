import { Knockout } from "@/components/Knockout";
import { PricingPlans } from "./PricingPlans";

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-4 border-t border-rule">
      <div className="frame col pt-10 pb-20 md:pt-12 md:pb-[130px]">
        <h2 id="pricing-title" className="sr-only">
          Pricing
        </h2>
        <Knockout word="PRICING" className="w-full max-w-[900px]" />
        <div className="mt-6 md:mt-8">
          <PricingPlans />
        </div>
      </div>
    </section>
  );
}
