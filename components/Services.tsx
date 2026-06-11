type Service = {
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
};

const iconProps = {
  width: 36,
  height: 36,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#E8621A",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const services: Service[] = [
  {
    num: "01",
    title: "Post-Construction Cleanup",
    description:
      "Final cleans, rough cleans, and debris removal that turn a finished build into a move-in-ready space.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 21h18" />
        <path d="M5 21V8l7-5 7 5v13" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Commercial Facility Cleaning",
    description:
      "Recurring and one-time cleaning for offices, retail, warehouses, and multi-tenant buildings.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="1" />
        <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Guest Turnover Cleaning",
    description:
      "Fast, reliable turnovers for short-term rentals and hospitality — spotless and guest-ready every time.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 7h18v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7Z" />
        <path d="M3 11h18" />
        <path d="M8 7V4h8v3" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "General Maintenance & Upkeep",
    description:
      "Ongoing janitorial, common-area care, and detail work that keeps your property at its best.",
    icon: (
      <svg {...iconProps}>
        <path d="M14.5 5.5 19 10l-8.5 8.5L4 19l.5-6.5L13 4l1.5 1.5Z" />
        <path d="M11 7l4 4" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-offwhite py-24 md:py-32">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <div className="max-w-3xl">
          <span className="section-label">What We Do</span>
          <h2 className="mt-5 font-display text-5xl font-bold uppercase leading-none tracking-tight text-ink md:text-6xl">
            Cleaning Built for the Job Site
          </h2>
          <p className="mt-5 font-body text-lg text-muted">
            From the last sweep after construction to keeping your facility
            running clean year-round, we handle the work most crews would rather
            leave behind.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.num}
              className="group relative rounded-sharp border-l-4 border-burnt bg-cream p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="flex items-start justify-between">
                <div className="rounded-sharp bg-burnt/10 p-3">{s.icon}</div>
                <span className="font-display text-4xl font-bold text-line transition-colors group-hover:text-burnt/40">
                  {s.num}
                </span>
              </div>
              <h3 className="mt-6 font-display text-3xl font-bold uppercase leading-none tracking-tight text-ink">
                {s.title}
              </h3>
              <p className="mt-3 font-body text-base leading-relaxed text-muted">
                {s.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
