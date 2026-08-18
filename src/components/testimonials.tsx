"use client";

import { testimonials } from "@/lib/site";
import { Reveal } from "./ui/reveal";

export function Testimonials() {
  return (
    <section className="bg-[#e8edff]">
      <div className="wrap section-pad">
        <div className="grid gap-8 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-2">
            <Reveal>
              <p className="eyebrow md:sticky md:top-28">Client words</p>
            </Reveal>
          </div>

          <div className="md:col-span-10">
            <h2 className="h-lg max-w-[14ch]">
              <span className="block">Good work gets noticed.</span>
              <span className="block text-cobalt">Great work gets remembered.</span>
            </h2>

            <div className="mt-16 grid border-l border-t border-ink/15 md:mt-24 md:grid-cols-2">
              {testimonials.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.08} className="h-full">
                  <figure className="flex h-full min-h-[28rem] flex-col border-b border-r border-ink/15 p-6 md:p-10">
                    <span aria-hidden="true" className="h-display text-[5rem] leading-none text-cobalt/25">
                      “
                    </span>
                    <blockquote className="mt-6 text-[clamp(1.25rem,2vw,1.8rem)] leading-[1.35] tracking-[-0.035em] text-ink">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-auto flex items-center gap-4 border-t border-ink/15 pt-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cobalt font-mono text-[11px] text-paper">
                        {t.initials}
                      </span>
                      <span>
                        <span className="block text-[14px] font-semibold text-ink">{t.name}</span>
                        <span className="eyebrow mt-1 block">{t.meta}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
