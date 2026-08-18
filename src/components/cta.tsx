"use client";

import Image from "next/image";
import { site } from "@/lib/site";
import { ContactForm } from "./contact-form";
import { LineReveal, Reveal } from "./ui/reveal";

export function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute left-[-12rem] top-[-16rem] h-[36rem] w-[36rem] rounded-full bg-cobalt/15 blur-[120px]" />
      <div className="wrap relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <p className="eyebrow !text-paper/60">Start a project</p>
              </div>
            </Reveal>

            <h2 className="h-display mt-8 max-w-[10ch] text-[clamp(3rem,4.8vw,5.75rem)]">
              <LineReveal lines={[<>Good work starts</>, <>with a clear brief.</>]} />
            </h2>

            <Reveal delay={0.08}>
              <p className="mt-7 max-w-[36rem] text-base leading-relaxed text-paper/68 sm:text-lg">
                Share the opportunity, the problem, or even the half-formed
                thought. We&apos;ll respond with a useful first take—not a generic
                sales deck.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-paper/15 pt-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-paper/45">
                    Direct email
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="link-wipe mt-2 block w-fit text-sm text-paper/90"
                  >
                    {site.email}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-paper/45">
                    Based in
                  </p>
                  <p className="mt-2 text-sm text-paper/90">Navi Mumbai, India</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="relative mt-8 h-64 overflow-hidden rounded-[1.5rem] border border-paper/10 sm:h-72 lg:h-64 xl:h-72">
                <Image
                  src="/images/contact-panel.webp"
                  alt="Abstract cobalt glass forms leading towards a warm illuminated doorway"
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover object-[center_58%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5">
                  <p className="max-w-[22ch] text-sm leading-snug text-paper/85">
                    Strategy, design and growth—under one roof.
                  </p>
                  <span className="rounded-full border border-paper/25 bg-ink/25 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.15em] backdrop-blur-md">
                    Evertiz / 2026
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={0.08} y={18}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
