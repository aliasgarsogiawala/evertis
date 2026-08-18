"use client";

import { industries } from "@/lib/site";
import { LineReveal, Reveal } from "./ui/reveal";

export function Industries() {
  return (
    <section id="industries" className="border-b border-t border-rule">
      <div className="wrap section-pad">
        <div className="grid gap-8 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-2">
            <Reveal>
              <p className="eyebrow md:sticky md:top-28">Sectors</p>
            </Reveal>
          </div>
          <div className="md:col-span-10">
            <h2 className="h-lg max-w-[14ch]">
              <LineReveal
                lines={[<>Where our work</>, <>tends to pay off.</>]}
              />
            </h2>
          </div>
        </div>

        <div className="mt-16 grid border-l border-t border-rule md:mt-24 md:grid-cols-2">
          {industries.map((it, i) => (
            <Reveal key={it.title} delay={(i % 2) * 0.06} className="h-full">
              <article className="group relative flex h-full min-h-72 flex-col overflow-hidden border-b border-r border-rule p-6 transition-colors duration-500 hover:bg-[#f1f3ff] md:min-h-80 md:p-10">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-cobalt transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                <div className="flex items-baseline justify-between gap-5">
                  <span className="tabular font-mono text-[11px] text-cobalt">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="text-[18px] text-ink/25 transition-transform duration-500 group-hover:-rotate-45 group-hover:text-cobalt">
                    ↗
                  </span>
                </div>
                <div className="mt-auto pt-16">
                  <h3 className="h-display text-[clamp(1.75rem,3vw,3rem)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                    {it.title}
                  </h3>
                  <p className="mt-5 max-w-md text-[14px] leading-relaxed text-ink-soft md:text-[15px]">
                    {it.body}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                    {it.tags.map((t) => (
                      <li key={t} className="eyebrow !text-ink/45">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
