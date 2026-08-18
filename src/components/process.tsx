"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { process } from "@/lib/site";
import { LineReveal, Reveal } from "./ui/reveal";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.75"],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="approach" className="border-b border-t border-rule bg-paper-2/55">
      <div className="wrap section-pad">
        <div className="grid gap-8 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-2">
            <Reveal>
              <p className="eyebrow md:sticky md:top-28">Approach</p>
            </Reveal>
          </div>
          <div className="md:col-span-10">
            <h2 className="h-lg max-w-[13ch]">
              <LineReveal lines={[<>A clear path from</>, <>first idea to scale.</>]} />
            </h2>
            <Reveal delay={0.1}>
              <p className="body-lg mt-8 max-w-2xl text-ink-soft md:ml-[25%] md:mt-12">
                A diagnosis first, then a written plan, then work that ships on a
                schedule. You always know what is being built and what it is
                meant to move.
              </p>
            </Reveal>
          </div>
        </div>

        <div ref={ref} className="mt-16 md:mt-24">
          <div className="relative h-px w-full bg-rule">
            <motion.span
              style={{ scaleX }}
              className="absolute inset-0 origin-left bg-accent"
            />
          </div>

          <div className="grid border-l border-rule md:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.07} className="h-full">
                <article className="group flex h-full min-h-72 flex-col border-b border-r border-rule p-6 transition-colors duration-500 hover:bg-paper md:min-h-[24rem] md:p-8">
                  <span className="tabular font-mono text-[11px] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="h-display mt-auto text-[clamp(2rem,3vw,3.25rem)] transition-transform duration-500 group-hover:-translate-y-1">
                    {p.step}
                  </h3>
                  <p className="mt-5 max-w-[28ch] text-[14px] leading-relaxed text-ink-soft">
                    {p.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
