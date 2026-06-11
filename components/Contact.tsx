"use client";

import { useState } from "react";

type Errors = Partial<Record<"name" | "phone" | "email" | "jobType" | "message", string>>;

const jobTypes = [
  "Post-Construction Cleanup",
  "Commercial Facility Cleaning",
  "Guest Turnover Cleaning",
  "General Maintenance & Upkeep",
  "Other / Not Sure",
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    jobType: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.phone.trim()) {
      next.phone = "Please enter a phone number.";
    } else if (form.phone.replace(/\D/g, "").length < 10) {
      next.phone = "Enter a valid 10-digit phone number.";
    }
    if (!form.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!emailPattern.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!form.jobType) next.jobType = "Select a job type.";
    if (!form.message.trim()) next.message = "Tell us a bit about the job.";
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    // No backend wired up — this is a UI-only submission.
    setSubmitted(true);
  }

  const inputBase =
    "w-full rounded-sharp border bg-offwhite px-4 py-3 font-body text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-burnt/40 focus:border-burnt transition-colors";

  return (
    <section id="contact" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          {/* Form */}
          <div>
            <span className="section-label">Get In Touch</span>
            <h2 className="mt-5 font-display text-5xl font-bold uppercase leading-none tracking-tight text-ink md:text-6xl">
              Request a Free Quote
            </h2>
            <p className="mt-5 max-w-xl font-body text-lg text-muted">
              Tell us about your project and we&apos;ll get back to you fast with
              a no-obligation estimate.
            </p>

            {submitted ? (
              <div className="mt-10 rounded-sharp border-l-4 border-burnt bg-offwhite p-8">
                <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-ink">
                  Thanks, {form.name.split(" ")[0]}!
                </h3>
                <p className="mt-3 font-body text-muted">
                  Your request is in. We&apos;ll reach out at{" "}
                  <span className="font-semibold text-ink">{form.phone}</span> or{" "}
                  <span className="font-semibold text-ink">{form.email}</span>{" "}
                  shortly. For anything urgent, email{" "}
                  <a
                    className="font-semibold text-burnt underline"
                    href="mailto:daniel@northjerseyconstructioncleanup.com"
                  >
                    daniel@northjerseyconstructioncleanup.com
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block font-body text-sm font-semibold uppercase tracking-wider text-ink">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Your name"
                      className={`${inputBase} ${errors.name ? "border-burnt" : "border-line"}`}
                    />
                    {errors.name && <p className="mt-1 font-body text-xs text-burnt">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-2 block font-body text-sm font-semibold uppercase tracking-wider text-ink">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      placeholder="(201) 555-0100"
                      className={`${inputBase} ${errors.phone ? "border-burnt" : "border-line"}`}
                    />
                    {errors.phone && <p className="mt-1 font-body text-xs text-burnt">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block font-body text-sm font-semibold uppercase tracking-wider text-ink">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@company.com"
                    className={`${inputBase} ${errors.email ? "border-burnt" : "border-line"}`}
                  />
                  {errors.email && <p className="mt-1 font-body text-xs text-burnt">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="jobType" className="mb-2 block font-body text-sm font-semibold uppercase tracking-wider text-ink">
                    Type of Job
                  </label>
                  <select
                    id="jobType"
                    value={form.jobType}
                    onChange={(e) => update("jobType", e.target.value)}
                    className={`${inputBase} ${errors.jobType ? "border-burnt" : "border-line"} ${
                      form.jobType ? "text-ink" : "text-muted/60"
                    }`}
                  >
                    <option value="" disabled>
                      Select a service…
                    </option>
                    {jobTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {errors.jobType && <p className="mt-1 font-body text-xs text-burnt">{errors.jobType}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block font-body text-sm font-semibold uppercase tracking-wider text-ink">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Square footage, location, timeline, anything we should know…"
                    className={`${inputBase} resize-none ${errors.message ? "border-burnt" : "border-line"}`}
                  />
                  {errors.message && <p className="mt-1 font-body text-xs text-burnt">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-sharp bg-burnt px-8 py-4 font-display text-2xl font-bold uppercase tracking-widest text-cream transition-colors hover:bg-ink sm:w-auto sm:px-12"
                >
                  Send Request
                </button>
              </form>
            )}
          </div>

          {/* Direct contact info */}
          <aside className="rounded-sharp bg-ink p-8 md:p-10">
            <div className="rule-orange mb-6" />
            <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-cream">
              Contact Direct
            </h3>
            <p className="mt-4 font-body text-cream/70">
              Prefer to reach out yourself? Daniel handles every quote
              personally.
            </p>

            <dl className="mt-8 space-y-6">
              <div>
                <dt className="font-body text-xs font-semibold uppercase tracking-widest text-secondary">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href="mailto:daniel@northjerseyconstructioncleanup.com"
                    className="font-body text-base text-cream underline decoration-burnt underline-offset-4 transition-colors hover:text-burnt"
                  >
                    daniel@northjerseyconstructioncleanup.com
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-body text-xs font-semibold uppercase tracking-widest text-secondary">
                  Payment
                </dt>
                <dd className="mt-1 font-body text-base text-cream/85">
                  Zelle accepted for fast, secure payment.
                </dd>
              </div>

              <div>
                <dt className="font-body text-xs font-semibold uppercase tracking-widest text-secondary">
                  Service Area
                </dt>
                <dd className="mt-1 font-body text-base text-cream/85">
                  New Jersey · New York City (all 5 boroughs) · Long Island
                  (Nassau &amp; Suffolk)
                </dd>
              </div>
            </dl>

            <div className="mt-8 border-t border-cream/15 pt-6">
              <p className="font-body text-sm text-cream/60">
                Long Island projects are also served by our sister company,{" "}
                <span className="font-semibold text-cream">
                  Long Island Construction Cleanup
                </span>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
