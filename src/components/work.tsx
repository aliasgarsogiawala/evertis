"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { clients } from "@/lib/site";
import { LineReveal, Reveal } from "./ui/reveal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const featured = [
  {
    client: "Hivaya Events",
    category: "Events · Campaign direction · Social",
    image: "/images/hivaya-campaign.webp",
    alt: "Art-directed red event installation with chrome and flowing fabric",
    tone: "bg-[#ef4b31]",
  },
  {
    client: "Turbo Fitness",
    category: "Fitness · Digital campaigns · Growth",
    image: "/images/turbo-campaign.webp",
    alt: "Futuristic silver performance sculpture in a cobalt studio",
    tone: "bg-[#3157ff]",
  },
] as const;

function FeaturedCard({
  project,
  index,
}: {
  project: (typeof featured)[number];
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-26, 26]);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.85, delay: index * 0.08, ease: EASE }}
      className={cn(
        "group overflow-hidden rounded-[1.35rem] p-3 text-paper md:p-4",
        project.tone,
        index === 0 ? "md:col-span-7" : "md:col-span-5 md:mt-24",
      )}
    >
      <div className="image-shine relative aspect-[4/5] overflow-hidden rounded-[0.9rem] bg-midnight md:aspect-[5/6]">
        <motion.div style={{ y }} className="absolute -inset-y-10 inset-x-0">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes={index === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
            className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-transparent" />
        <p className="eyebrow absolute left-5 top-5 !text-paper/70">0{index + 1} / Featured</p>
        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-5">
          <div>
            <h3 className="h-display text-[clamp(1.9rem,4vw,3.7rem)]">{project.client}</h3>
            <p className="mt-2 text-[12px] text-paper/70 md:text-[13px]">{project.category}</p>
          </div>
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/35 transition-transform duration-500 group-hover:-rotate-45"
          >
            ↗
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function Work() {
  const [hovered, setHovered] = useState<number | null>(null);
  const zone = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 34, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 320, damping: 34, mass: 0.5 });

  const onMove = (e: React.PointerEvent) => {
    const r = zone.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section id="work" className="border-b border-rule">
      <div className="wrap section-pad">
        <div className="grid gap-8 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-2">
            <Reveal>
              <p className="eyebrow md:sticky md:top-28">Selected clients</p>
            </Reveal>
          </div>
          <div className="md:col-span-10">
            <h2 className="h-lg max-w-[17ch]">
              <LineReveal
                lines={[<>Businesses across Navi Mumbai</>, <>we build and market for.</>]}
              />
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:mt-24 md:grid-cols-12 md:gap-7">
          {featured.map((project, index) => (
            <FeaturedCard key={project.client} project={project} index={index} />
          ))}
        </div>

      <div
        ref={zone}
        onPointerMove={onMove}
        onPointerLeave={() => setHovered(null)}
        className="relative mt-20 border-t border-rule md:mt-32"
      >
        <div className="grid grid-cols-12 border-b border-rule py-4">
          <p className="eyebrow col-span-8">More partnerships</p>
          <p className="eyebrow col-span-4 text-right md:text-left">Sector</p>
        </div>
        {clients.map((c, i) => (
          <Reveal key={c.file} delay={Math.min(i, 6) * 0.03} y={10}>
            <div
              onPointerEnter={() => setHovered(i)}
              className="group grid grid-cols-12 items-center gap-4 border-b border-rule py-5 transition-colors duration-300 md:py-6"
            >
              <span className="tabular col-span-2 font-mono text-[11px] text-muted md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "col-span-6 text-[clamp(1.05rem,2vw,1.6rem)] tracking-[-0.02em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:col-span-6",
                  hovered === i ? "translate-x-2 text-ink" : "text-ink/70",
                )}
              >
                {c.name}
              </span>
              <span className="col-span-4 text-right text-[12px] text-muted md:col-span-4 md:text-left md:text-[13px]">
                {c.category}
              </span>
              <span className="hidden md:col-span-1 md:flex md:justify-end">
                <span
                  className={cn(
                    "h-px w-8 origin-right bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    hovered === i ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </span>
            </div>
          </Reveal>
        ))}

        {/* Cursor-following logo preview (desktop only) */}
        <motion.div
          aria-hidden
          style={{ x: sx, y: sy }}
          className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
        >
          <AnimatePresence>
            {hovered !== null && (
              <motion.div
                key={clients[hovered].file}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="flex h-28 w-44 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border border-rule bg-paper px-6 shadow-[0_18px_40px_-24px_rgba(20,17,15,0.45)]"
              >
                <Image
                  src={`/logos/${clients[hovered].file}.webp`}
                  alt=""
                  width={200}
                  height={90}
                  className="max-h-14 w-auto max-w-full object-contain"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
