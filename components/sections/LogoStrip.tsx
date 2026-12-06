// Fictional companies. Inline SVG with explicit size: zero requests, zero layout shift.
const marks: { name: string; glyph: React.ReactNode }[] = [
  { name: "Vellum", glyph: <rect x="1" y="5" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /> },
  { name: "Kestrel", glyph: <path d="M1 17 7 5l6 12z" fill="currentColor" /> },
  { name: "Tidewell", glyph: <path d="M1 9c2-3 4-3 6 0s4 3 6 0M1 15c2-3 4-3 6 0s4 3 6 0" fill="none" stroke="currentColor" strokeWidth="2" /> },
  { name: "Ostra", glyph: <circle cx="7" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="2.5" /> },
  { name: "Paperkite", glyph: <path d="M7 3 13 11 7 19 1 11z" fill="currentColor" /> },
  { name: "Brightloom", glyph: <path d="M2 4v14M7 4v14M12 4v14" stroke="currentColor" strokeWidth="2" /> },
];

export function LogoStrip() {
  return (
    <section aria-label="Customers" className="border-y border-rule">
      <div className="frame col py-10 md:py-12">
        <p className="text-center text-xs text-ash md:text-left">Teams at fictional companies that ship on time</p>
        <ul className="mt-6 grid grid-cols-2 gap-y-6 text-chalk/40 sm:grid-cols-3 md:mt-7 lg:flex lg:justify-between">
          {marks.map(({ name, glyph }) => (
            <li key={name} className="flex justify-center">
              <span className="group flex items-center gap-2 font-display text-sm font-bold transition-colors duration-300 hover:text-chalk/90">
                <svg width="14" height="22" viewBox="0 0 14 22" aria-hidden className="transition-[scale,color] duration-300 group-hover:scale-125 group-hover:text-ember">
                  {glyph}
                </svg>
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
