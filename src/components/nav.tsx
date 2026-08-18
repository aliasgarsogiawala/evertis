"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Nav({ theme = "auto" }: { theme?: "auto" | "light" }) {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const transparent = theme === "auto" && !scrolled && !open;

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          transparent
            ? "border-b border-paper/10 text-paper"
            : "border-b border-rule bg-paper/88 text-ink backdrop-blur-md",
        )}
      >
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent"
        />
        <div className="wrap flex h-16 items-center justify-between md:h-20">
          <Link href="/" aria-label="Evertiz Solutions — home">
            <Image
              src="/logo.webp"
              alt="Evertiz Solutions"
              width={132}
              height={42}
              priority
              className={cn(
                "h-6 w-auto transition-[filter] duration-300 md:h-7",
                transparent && "brightness-0 invert",
              )}
            />
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  "link-wipe text-[13px] transition-colors",
                  transparent ? "text-paper/75 hover:text-paper" : "text-ink-soft hover:text-ink",
                )}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className={cn(
                "rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors duration-300",
                transparent
                  ? "bg-paper text-ink hover:bg-accent hover:text-paper"
                  : "bg-ink text-paper hover:bg-accent",
              )}
            >
              Start a project
            </a>
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="-mr-1 flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span
              className={cn(
                "h-px w-5 transition-all duration-300",
                transparent ? "bg-paper" : "bg-ink",
                open && "translate-y-[3px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-px w-5 transition-all duration-300",
                transparent ? "bg-paper" : "bg-ink",
                open && "-translate-y-[3px] -rotate-45",
              )}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-paper pt-16 md:hidden"
          >
            <div className="wrap flex h-full flex-col pt-10">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="h-display border-b border-rule py-5 text-[9vw]"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`mailto:${site.email}`}
                className="eyebrow mt-10 !text-ink"
              >
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
