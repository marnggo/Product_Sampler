import { Hero } from "@/components/hero/Hero";
import { FAQ } from "@/components/sections/FAQ";
import { Features } from "@/components/sections/Features";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { OwnerResolution } from "@/components/sections/OwnerResolution";
import { Pricing } from "@/components/sections/Pricing";
import { SlashList } from "@/components/sections/SlashList";
import { WaitlistModal } from "@/components/WaitlistModal";
import { AboutDialog } from "@/components/AboutDialog";

// shortcut: placeholder until the personal site is live, swap in its URL then.
const WEBSITE = "#";
const GITHUB = "https://github.com/marnggo";

const credit =
  "inline-flex h-7 items-center rounded-full border border-rule px-3 text-xs font-medium text-chalk transition-colors hover:border-ember hover:text-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember";

export default function Home() {
  return (
    <>
      <div className="border-b border-rule">
        <div className="frame flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2.5 md:px-[var(--gr)]">
          <p className="text-xs text-ash">
            Designed and built by <span className="font-medium text-chalk">Marn</span>
          </p>
          <nav aria-label="Marn" className="flex gap-2">
            <a href={WEBSITE} className={credit}>
              Website
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className={credit}>
              GitHub
            </a>
          </nav>
        </div>
      </div>
      <main>
        <Hero />
        <LogoStrip />
        <SlashList />
        <Features />
        <OwnerResolution />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WaitlistModal />
      <AboutDialog />
    </>
  );
}
