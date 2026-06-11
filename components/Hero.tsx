export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-ink"
    >
      {/* Dark geometric background with orange accent lines */}
      <div className="absolute inset-0" aria-hidden="true">
        <svg
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 1440 900"
        >
          <defs>
            <linearGradient id="heroFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1C1008" />
              <stop offset="60%" stopColor="#241608" />
              <stop offset="100%" stopColor="#160C04" />
            </linearGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#heroFade)" />
          {/* Diagonal structural lines */}
          <g stroke="#E8621A" strokeWidth="2" opacity="0.5">
            <line x1="900" y1="-100" x2="1600" y2="600" />
            <line x1="1020" y1="-100" x2="1720" y2="600" />
            <line x1="1140" y1="-100" x2="1840" y2="600" />
          </g>
          <g stroke="#7A5C3A" strokeWidth="1" opacity="0.25">
            <line x1="0" y1="220" x2="1440" y2="220" />
            <line x1="0" y1="450" x2="1440" y2="450" />
            <line x1="0" y1="680" x2="1440" y2="680" />
          </g>
          {/* Orange accent block */}
          <rect x="1180" y="640" width="180" height="180" fill="#E8621A" opacity="0.9" />
          <rect x="1180" y="640" width="180" height="14" fill="#F4884A" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-container px-5 pt-28 pb-16 md:px-8">
        <span className="section-label !text-secondary">
          North Jersey Construction Cleanup
        </span>

        <h1 className="mt-6 max-w-4xl font-display text-[3.5rem] font-extrabold uppercase leading-[0.92] tracking-tight text-cream sm:text-7xl lg:text-[6rem]">
          We Clean What Others Leave Behind
        </h1>

        <p className="mt-7 max-w-2xl font-body text-lg text-cream/80 md:text-xl">
          Post-construction &amp; facility cleaning across New Jersey, New York
          City, and Long Island. Job-site ready, detail-obsessed, and on schedule.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#contact"
            className="rounded-sharp bg-burnt px-8 py-4 text-center font-body text-sm font-semibold uppercase tracking-wider text-cream transition-colors hover:bg-secondary"
          >
            Request a Quote
          </a>
          <a
            href="#services"
            className="rounded-sharp border-2 border-cream/40 px-8 py-4 text-center font-body text-sm font-semibold uppercase tracking-wider text-cream transition-colors hover:border-burnt hover:text-burnt"
          >
            Our Services
          </a>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 font-body text-sm uppercase tracking-wider text-cream/60">
          <span>Licensed &amp; Insured</span>
          <span className="hidden h-4 w-px bg-cream/20 sm:block" />
          <span>NJ · NYC · Long Island</span>
          <span className="hidden h-4 w-px bg-cream/20 sm:block" />
          <span>Contractor-Trusted</span>
        </div>
      </div>
    </section>
  );
}
