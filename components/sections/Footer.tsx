import { Logo } from "@/components/hero/Hero";
import { AboutLink } from "@/components/AboutDialog";

const links = [
  ["Live demo", "#demo"],
  ["How Brevity works", "#features"],
  ["Pricing", "#pricing"],
  ["FAQ", "#faq"],
];

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="frame col flex flex-col gap-8 pt-11 pb-10 md:gap-12 md:pt-14">
        <div className="flex flex-col gap-8 md:flex-row md:gap-24">
          <div className="flex flex-col gap-3.5">
            <Logo />
            <p className="text-sm text-ash">Every meeting, cut to what ships.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-3">
            <p className="text-[13px] font-medium text-chalk">Product</p>
            {links.map(([label, href]) => (
              <a key={href} href={href} className="w-fit text-sm text-ash transition-colors hover:text-chalk">
                <span className="link-draw">{label}</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <AboutLink>
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-ember" />
            Heads up: Brevity is made up. A design engineering concept piece.
          </AboutLink>
          <p className="text-xs text-ash">© 2026 Brevity (not a real company)</p>
        </div>
      </div>
    </footer>
  );
}
