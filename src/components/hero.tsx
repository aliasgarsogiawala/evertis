"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { site } from "@/lib/site";
import { Button, TextLink } from "./ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;

const LINES = ["Built to be seen.", "Made to convert."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.13]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] overflow-hidden bg-ink text-paper"
    >
      <motion.div
        aria-hidden
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0"
      >
        <Image
          src="/images/agency-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[64%_center]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,11,35,0.96)_0%,rgba(7,11,35,0.82)_35%,rgba(7,11,35,0.2)_72%,rgba(7,11,35,0.42)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(7,11,35,0.86)_0%,transparent_44%)]" />
      <div className="hero-grid absolute inset-0 opacity-25" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="wrap relative z-10 flex min-h-[100svh] flex-col pb-8 pt-32 md:pb-12 md:pt-44"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="eyebrow !text-paper/65"
        >
          Independent digital studio — Navi Mumbai
        </motion.p>

        <h1 className="h-display mt-8 max-w-[11ch] text-[clamp(3.45rem,8.9vw,9.3rem)] leading-[0.86] tracking-[-0.065em] md:mt-12">
          {LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={{ y: "108%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.05, delay: 0.14 + i * 0.09, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55, ease: EASE }}
          className="mt-auto grid gap-8 border-t border-paper/20 pt-7 md:grid-cols-12 md:items-end"
        >
          <p className="body-lg max-w-xl text-paper/75 md:col-span-5">
            Evertiz builds distinctive websites, campaigns and search systems
            that turn attention into actual customers.
          </p>

          <div className="flex flex-wrap items-center gap-5 md:col-span-4 md:col-start-7 md:justify-center">
            <Button href="#contact" tone="paper">Start a project</Button>
            <TextLink href="#work" className="text-paper/80">
              Explore our work
            </TextLink>
          </div>

          <div className="hidden text-right md:col-span-2 md:block">
            <p className="eyebrow !text-paper/45">Based in</p>
            <p className="mt-2 text-[13px] text-paper/80">{site.city}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
          className="absolute bottom-0 right-5 hidden h-20 w-px origin-bottom bg-paper/35 md:right-10 md:block"
        />
      </motion.div>
    </section>
  );
}
