import type { ReactNode } from "react";
import { Nav } from "./nav";
import { Footer } from "./footer";
import { Reveal } from "./ui/reveal";

export type LegalSection = {
  title: string;
  body: ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
  outro,
}: {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
  outro?: ReactNode;
}) {
  return (
    <>
      <Nav theme="light" />
      <main id="top">
        <header className="border-b border-rule">
          <div className="wrap pb-16 pt-36 md:pb-24 md:pt-52">
            <div className="grid gap-8 md:grid-cols-12 md:gap-x-10">
              <p className="eyebrow md:col-span-2">{eyebrow}</p>
              <div className="md:col-span-10">
                <h1 className="h-display max-w-[14ch] text-[clamp(3rem,7vw,7rem)]">
                  {title}
                </h1>
                <div className="body-lg mt-10 max-w-3xl space-y-4 text-ink-soft md:ml-[20%] md:mt-14">
                  {intro}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="wrap py-16 md:py-24">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={0.03 * i}>
              <section className="grid gap-6 border-b border-rule py-12 md:grid-cols-12 md:gap-10 md:py-16">
                <div className="md:col-span-3">
                  <div className="md:sticky md:top-28">
                    <span className="tabular font-mono text-[11px] text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="display-kicker mt-3 max-w-[16ch]">
                      {s.title}
                    </h2>
                  </div>
                </div>
                <div className="max-w-[70ch] space-y-5 text-[15px] leading-relaxed text-ink-soft md:col-span-8 md:col-start-5 md:text-[16px]">
                  {s.body}
                </div>
              </section>
            </Reveal>
          ))}

          {outro ? <div className="pt-14">{outro}</div> : null}
        </div>
      </main>
      <Footer />
    </>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function Callout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border-l-2 border-accent bg-paper-2/70 px-5 py-4">
      <p className="eyebrow mb-2">{title}</p>
      <p className="text-[15px] leading-relaxed text-ink">{children}</p>
    </div>
  );
}
