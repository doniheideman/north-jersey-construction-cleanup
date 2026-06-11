const points = [
  {
    stat: "100%",
    title: "Licensed & Insured",
    description:
      "Fully licensed and insured for commercial and construction sites, so your project and property are always protected.",
  },
  {
    stat: "3",
    title: "Regions Covered",
    description:
      "New Jersey, all five NYC boroughs, and Long Island — one trusted crew across the entire tri-state area.",
  },
  {
    stat: "24/7",
    title: "Contractor-Trusted",
    description:
      "General contractors and property managers count on us to hit deadlines and pass final walkthroughs.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-ink py-24 md:py-28">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <div className="max-w-3xl">
          <span className="section-label !text-secondary">Why Choose Us</span>
          <h2 className="mt-5 font-display text-5xl font-bold uppercase leading-none tracking-tight text-cream md:text-6xl">
            A Crew Contractors Rehire
          </h2>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sharp border border-cream/10 bg-cream/10 sm:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="bg-ink p-8 md:p-10">
              <div className="rule-orange mb-6" />
              <p className="font-display text-6xl font-extrabold leading-none text-burnt md:text-7xl">
                {p.stat}
              </p>
              <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-cream">
                {p.title}
              </h3>
              <p className="mt-3 font-body text-base leading-relaxed text-cream/65">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
