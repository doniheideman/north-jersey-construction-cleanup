const regions = [
  {
    name: "New Jersey",
    sub: "Statewide",
    items: [
      "Bergen, Passaic & Hudson Counties",
      "Essex, Morris & Union Counties",
      "Shore & Central Jersey job sites",
    ],
  },
  {
    name: "New York City",
    sub: "All 5 Boroughs",
    items: [
      "Manhattan & Brooklyn",
      "Queens & The Bronx",
      "Staten Island",
    ],
  },
  {
    name: "Long Island",
    sub: "Nassau & Suffolk",
    items: [
      "Nassau County",
      "Suffolk County",
      "Via our sister company, Long Island Construction Cleanup",
    ],
  },
];

function Check() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#E8621A"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-1 shrink-0"
      aria-hidden="true"
    >
      <path d="M4 12l5 5L20 6" />
    </svg>
  );
}

export default function Coverage() {
  return (
    <section id="coverage" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
          {/* Left: heading + map */}
          <div>
            <span className="section-label">Where We Work</span>
            <h2 className="mt-5 font-display text-5xl font-bold uppercase leading-none tracking-tight text-ink md:text-6xl">
              Across the Tri-State Area
            </h2>
            <p className="mt-5 font-body text-lg text-muted">
              One call covers New Jersey, New York City, and Long Island. If
              there&apos;s a job site in the metro, we can get there.
            </p>

            {/* Simple stylized SVG map placeholder */}
            <div className="mt-8 rounded-sharp border border-line bg-offwhite p-6">
              <svg viewBox="0 0 320 200" className="w-full" aria-label="Service area map">
                <rect width="320" height="200" fill="#FFFFF8" />
                {/* NJ */}
                <path
                  d="M70 40 L110 35 L120 90 L100 150 L75 160 L60 110 Z"
                  fill="#E8621A"
                  opacity="0.85"
                />
                {/* NYC */}
                <path
                  d="M120 70 L150 60 L160 95 L130 105 Z"
                  fill="#F4884A"
                  opacity="0.9"
                />
                {/* Long Island */}
                <path
                  d="M150 95 L255 80 L270 95 L160 112 Z"
                  fill="#1C1008"
                  opacity="0.85"
                />
                <g fill="#7A5C3A" fontFamily="sans-serif" fontSize="10">
                  <text x="72" y="100">NJ</text>
                  <text x="132" y="86" fill="#1C1008">NYC</text>
                  <text x="200" y="100" fill="#FFFFF8">LONG ISLAND</text>
                </g>
              </svg>
            </div>
          </div>

          {/* Right: region columns */}
          <div className="grid gap-6 sm:grid-cols-3">
            {regions.map((r) => (
              <div
                key={r.name}
                className="rounded-sharp border-t-4 border-burnt bg-offwhite p-6 shadow-sm"
              >
                <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-tight text-ink">
                  {r.name}
                </h3>
                <p className="mt-1 font-body text-xs font-semibold uppercase tracking-widest text-burnt">
                  {r.sub}
                </p>
                <ul className="mt-5 space-y-3">
                  {r.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 font-body text-sm leading-snug text-muted"
                    >
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
