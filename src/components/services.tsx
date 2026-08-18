"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "@/lib/site";
import { LineReveal, Reveal } from "./ui/reveal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Services() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-paper/10 bg-midnight text-paper"
    >
      <div className="absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full bg-cobalt/25 blur-[110px]" />
      <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-accent/20 blur-[100px]" />
      <div className="hero-grid absolute inset-0 opacity-[0.08]" />
      <div className="wrap section-pad relative">
        <div className="grid gap-8 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-2">
            <Reveal>
              <p className="eyebrow !text-paper/50 md:sticky md:top-28">Services</p>
            </Reveal>
          </div>
          <div className="md:col-span-10">
            <h2 className="h-lg max-w-[13ch]">
              <LineReveal
                lines={[<>Four disciplines,</>, <>run by one team.</>]}
              />
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-12">
          {/* Index */}
          <div className="border-t border-paper/15 md:col-span-7">
            {services.map((s, i) => (
              <div key={s.slug} className="border-b border-paper/15">
                <button
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-expanded={active === i}
                  aria-controls={`service-${s.slug}`}
                  className="flex w-full items-baseline gap-5 py-6 text-left md:gap-8 md:py-8"
                >
                  <span
                    className={cn(
                      "tabular font-mono text-xs transition-colors duration-300",
                      active === i ? "text-accent" : "text-paper/35",
                    )}
                  >
                    {s.no}
                  </span>
                  <span
                    className={cn(
                      "h-display flex-1 text-[clamp(1.5rem,3.4vw,2.6rem)] transition-colors duration-300",
                      active === i ? "text-paper" : "text-paper/35",
                    )}
                  >
                    {s.title}
                  </span>
                  <span
                    className={cn(
                      "h-px w-8 shrink-0 origin-right bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-14",
                      active === i ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </button>

                {/* Mobile: detail sits inline under the active row */}
                {active === i && (
                  <div id={`service-${s.slug}`} className="pb-6 md:hidden">
                    <p className="text-[15px] leading-relaxed text-paper/70">
                      {s.body}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                      {s.points.map((p) => (
                        <li key={p} className="text-[13px] text-paper/45">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Detail panel */}
          <div className="hidden md:col-span-5 md:block">
            <div className="sticky top-28 border-t border-paper/15 pt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <p className="text-[17px] leading-snug text-paper">
                    {current.lede}
                  </p>
                  <p className="mt-5 text-[15px] leading-relaxed text-paper/65">
                    {current.body}
                  </p>
                  <ul className="mt-8 border-t border-paper/15">
                    {current.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-center justify-between border-b border-paper/15 py-3 text-[14px] text-paper/70"
                      >
                        {p}
                        <span className="h-1 w-1 rounded-full bg-accent" />
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
