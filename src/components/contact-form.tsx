"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const serviceOptions = [
  "Website design & development",
  "Google & Meta advertising",
  "Social media marketing",
  "Local SEO",
  "A complete growth partnership",
  "Something else",
];

const budgetOptions = [
  "Not sure yet",
  "₹50k – ₹1L",
  "₹1L – ₹3L",
  "₹3L – ₹5L",
  "₹5L+",
];

const fieldClassName =
  "w-full border-0 border-b border-ink/20 bg-transparent px-0 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-accent focus:ring-0";

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
      fill="none"
    >
      <path d="M4 10h11M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const budget = String(data.get("budget") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(`New project enquiry from ${name}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company / website: ${company || "Not provided"}`,
        `Interested in: ${service}`,
        `Indicative budget: ${budget}`,
        "",
        "Project details:",
        message,
      ].join("\n"),
    );

    setStatus("Your email app is opening with the enquiry ready to send.");
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] bg-paper p-5 text-ink shadow-[0_28px_80px_rgba(0,0,0,0.22)] sm:p-8 lg:p-10"
    >
      <div className="mb-8 flex items-start justify-between gap-6 border-b border-ink/10 pb-6">
        <div>
          <p className="eyebrow !text-accent">Project enquiry</p>
          <h3 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Let&apos;s make the next move count.
          </h3>
        </div>
        <span className="mt-1 hidden shrink-0 rounded-full border border-ink/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55 sm:inline-block">
          Takes 2 min
        </span>
      </div>

      <div className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
            Your name *
          </span>
          <input
            className={fieldClassName}
            type="text"
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="What should we call you?"
            required
          />
        </label>

        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
            Work email *
          </span>
          <input
            className={fieldClassName}
            type="email"
            id="contact-email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
        </label>

        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
            Company or website
          </span>
          <input
            className={fieldClassName}
            type="text"
            id="contact-company"
            name="company"
            autoComplete="organization"
            placeholder="Brand name or URL"
          />
        </label>

        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
            What do you need? *
          </span>
          <select
            className={`${fieldClassName} cursor-pointer`}
            id="contact-service"
            name="service"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block sm:col-span-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
            Indicative budget
          </span>
          <select
            className={`${fieldClassName} cursor-pointer`}
            id="contact-budget"
            name="budget"
            defaultValue={budgetOptions[0]}
          >
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block sm:col-span-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
            Tell us about the project *
          </span>
          <textarea
            className={`${fieldClassName} min-h-28 resize-y`}
            id="contact-message"
            name="message"
            placeholder="What are you trying to achieve, and what is getting in the way?"
            required
          />
        </label>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[34ch] text-xs leading-relaxed text-ink/50">
          This opens your email app with every detail ready to send. We usually
          reply within one business day.
        </p>
        <button
          type="submit"
          className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-accent px-6 text-sm font-semibold text-paper transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Send enquiry
          <Arrow />
        </button>
      </div>

      <p className="mt-4 text-xs text-accent" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
