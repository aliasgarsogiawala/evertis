"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { site } from "@/lib/site";
import { LineReveal, Reveal } from "./ui/reveal";

const FIGURES = [
  { value: 16, suffix: "+", label: "Brands shipped" },
  { value: 8, suffix: "", label: "Navi Mumbai hubs served" },
  { value: 4, suffix: "", label: "Disciplines, one team" },
  { value: 5.0, suffix: "", label: "Average client rating", decimals: 1 },
];

function Figure({
  value,
  suffix,
  decimals = 0,
}: {
  value: number;
  suffix: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = v.toFixed(decimals) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, decimals]);

  return (
    <span ref={ref} className="tabular">
      0{suffix}
    </span>
  );
}

export function Intro() {
  return (
    <section className="border-b border-rule">
      <div className="wrap section-pad">
        <div className="grid gap-8 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-2">
            <Reveal>
              <p className="eyebrow md:sticky md:top-28">About the studio</p>
            </Reveal>
          </div>

          <div className="md:col-span-10">
            <h2 className="h-lg max-w-[16ch]">
              <LineReveal
                lines={[
                  <>Local insight.</>,
                  <>World-class digital thinking.</>,
                ]}
              />
            </h2>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-rule pt-10 md:mt-20 md:grid-cols-12 md:gap-x-10 md:pt-12">
          <div className="hidden md:col-span-2 md:block">
            <Reveal>
              <span className="display-kicker text-accent">We make digital feel human.</span>
            </Reveal>
          </div>

          <div className="grid gap-8 md:col-span-8 md:col-start-5 md:grid-cols-2 md:gap-14">
            <Reveal delay={0.05}>
              <p className="body-lg text-ink-soft">
                We pair engineered websites with disciplined local SEO and
                always-on social, so people searching in your neighbourhood find
                you before they find a competitor. Everything is produced by the
                same small team in Seawoods.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body-lg text-ink-soft">
                No agency middlemen, vague retainers or reporting theatre. You
                get a written plan, work that ships on schedule, and outcomes
                measured in enquiries rather than impressions.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <dl className="mt-16 grid grid-cols-2 border-l border-t border-rule md:mt-24 md:grid-cols-4">
            {FIGURES.map((f) => (
              <div
                key={f.label}
                className="min-h-36 border-b border-r border-rule p-5 md:min-h-48 md:p-8"
              >
                <dt className="h-display text-[clamp(2.5rem,5vw,5.25rem)] text-ink">
                  <Figure
                    value={f.value}
                    suffix={f.suffix}
                    decimals={f.decimals ?? 0}
                  />
                </dt>
                <dd className="mt-3 max-w-[14ch] text-[12px] leading-snug text-muted md:mt-5 md:text-[13px]">
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="eyebrow">Across Navi Mumbai</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {site.areas.map((a) => (
                <span key={a} className="text-[12px] font-medium text-ink-soft md:text-[13px]">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
