const testimonials = [
  {
    quote:
      "They handled the final clean on a 40-unit build and had every floor ready a full day ahead of our walkthrough. The detail on the windows and trim made us look great to the owner.",
    name: "Marcus Reyes",
    role: "Project Manager, Hudson Ridge Builders",
  },
  {
    quote:
      "We manage a dozen commercial properties and NJCC is the only crew we don't have to double-check. Reliable, professional, and they show up when they say they will.",
    name: "Danielle Okafor",
    role: "Regional Property Manager, Meridian Commercial",
  },
  {
    quote:
      "Post-construction dust is brutal and most cleaners cut corners. These guys got our retail space spotless before opening day. We've already booked them for the next location.",
    name: "Tony Caruso",
    role: "GC, Caruso Construction Group",
  },
];

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#E8621A" aria-hidden="true">
          <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 20.4l1.5-6.8L2.2 9l6.9-.7L12 2Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-offwhite py-24 md:py-32">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <div className="max-w-3xl">
          <span className="section-label">Trusted On Site</span>
          <h2 className="mt-5 font-display text-5xl font-bold uppercase leading-none tracking-tight text-ink md:text-6xl">
            What Our Clients Say
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-sharp border border-line bg-cream p-8 shadow-sm"
            >
              <Stars />
              <blockquote className="mt-5 flex-1 font-body text-base leading-relaxed text-ink/85">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-5">
                <p className="font-display text-xl font-bold uppercase tracking-wide text-ink">
                  {t.name}
                </p>
                <p className="font-body text-sm text-muted">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
