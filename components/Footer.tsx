const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#why-us" },
  { label: "Coverage Area", href: "#coverage" },
  { label: "Contact", href: "#contact" },
];

function SocialIcon({ path, label }: { path: string; label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-sharp border border-cream/20 text-cream/70 transition-colors hover:border-burnt hover:text-burnt"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={path} />
      </svg>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-[2] bg-ink py-16">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <span className="font-display text-4xl font-extrabold uppercase tracking-wider text-burnt">
              NJCC
            </span>
            <p className="mt-4 max-w-sm font-body text-cream/70">
              North Jersey Construction Cleanup — post-construction and
              commercial facility cleaning done right the first time.
            </p>
            <p className="mt-4 font-body text-sm uppercase tracking-wider text-cream/50">
              Serving New Jersey, New York City &amp; Long Island
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-xl font-bold uppercase tracking-wide text-cream">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-body text-sm text-cream/70 transition-colors hover:text-burnt"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + social */}
          <div>
            <h3 className="font-display text-xl font-bold uppercase tracking-wide text-cream">
              Get In Touch
            </h3>
            <a
              href="mailto:daniel@northjerseyconstructioncleanup.com"
              className="mt-4 block break-words font-body text-sm text-cream/70 transition-colors hover:text-burnt"
            >
              daniel@northjerseyconstructioncleanup.com
            </a>
            <p className="mt-2 font-body text-sm text-cream/50">Zelle accepted</p>
            <div className="mt-5 flex gap-3">
              <SocialIcon
                label="Facebook"
                path="M13 22v-8h3l1-4h-4V8c0-1 .3-2 2-2h2V2.5C18.5 2.3 17 2 15.8 2 13 2 11 3.7 11 6.9V10H8v4h3v8h2Z"
              />
              <SocialIcon
                label="Instagram"
                path="M12 7.5A4.5 4.5 0 1 0 12 16.5 4.5 4.5 0 0 0 12 7.5Zm0 7.4A2.9 2.9 0 1 1 12 9.1a2.9 2.9 0 0 1 0 5.8ZM17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5Zm3.4 15A3.4 3.4 0 0 1 17 20.4H7A3.4 3.4 0 0 1 3.6 17V7A3.4 3.4 0 0 1 7 3.6h10A3.4 3.4 0 0 1 20.4 7v10ZM17.8 6a1.2 1.2 0 1 1-1.2 1.2A1.2 1.2 0 0 1 17.8 6Z"
              />
              <SocialIcon
                label="LinkedIn"
                path="M6.5 8H3.7v12.3h2.8V8ZM5.1 3.4a1.6 1.6 0 1 0 0 3.3 1.6 1.6 0 0 0 0-3.3ZM20.3 13.4c0-3-1.6-4.4-3.8-4.4a3.3 3.3 0 0 0-3 1.6V8H10.7c0 .8 0 12.3 0 12.3h2.8v-6.8c0-.4 0-.7.1-1a1.9 1.9 0 0 1 1.8-1.3c1.3 0 1.8 1 1.8 2.4v6.7h2.8v-7Z"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-6 sm:flex-row sm:items-center">
          <p className="font-body text-sm text-cream/50">
            © {new Date().getFullYear()} North Jersey Construction Cleanup. All
            rights reserved.
          </p>
          <p className="font-body text-sm text-cream/50">
            Sister company:{" "}
            <span className="text-cream/70">Long Island Construction Cleanup</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
