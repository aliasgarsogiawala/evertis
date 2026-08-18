import Image from "next/image";
import Link from "next/link";
import { services, site } from "@/lib/site";

const legal = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cancellation & Refund", href: "/refund-policy" },
];

export function Footer() {
  return (
    <footer className="overflow-hidden bg-midnight text-paper">
      <div className="wrap pt-16 md:pt-24">
        <div className="flex items-center justify-between border-b border-paper/15 pb-8">
          <Image
            src="/logo.webp"
            alt="Evertiz Solutions"
            width={150}
            height={48}
            className="h-7 w-auto brightness-0 invert"
          />
          <a
            href="#top"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/25 text-[15px] transition-colors hover:bg-paper hover:text-midnight"
            aria-label="Back to top"
          >
            ↑
          </a>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-12 md:gap-x-10 md:py-20">
          <div className="md:col-span-3">
            <p className="display-kicker max-w-[15ch] text-paper">
              Digital work with clarity, character and commercial intent.
            </p>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-paper/55">
              A digital marketing and web development studio based in Seawoods,
              Navi Mumbai.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-5">
            <p className="eyebrow !text-paper/40">Services</p>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href="#services" className="link-wipe text-[14px] text-paper/70">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow !text-paper/40">Legal</p>
            <ul className="mt-5 space-y-3">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-wipe text-[14px] text-paper/70">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow !text-paper/40">Contact</p>
            <a href={`mailto:${site.email}`} className="link-wipe mt-5 block text-[15px]">
              {site.email}
            </a>
            <p className="mt-4 text-[14px] leading-relaxed text-paper/55">
              Seawoods, Navi Mumbai,
              <br />
              Maharashtra, India
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-wipe text-[13px] text-paper/70"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-paper/15 py-6">
          <div className="flex flex-col gap-3 text-[11px] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Serving {site.areas.slice(0, -1).join(", ")} and{" "}
              {site.areas[site.areas.length - 1]}.
            </p>
            <p>© {new Date().getFullYear()} Evertiz Solutions</p>
          </div>
        </div>

        <p aria-hidden="true" className="h-display -mb-[0.16em] whitespace-nowrap text-center text-[clamp(4rem,17vw,15rem)] leading-none tracking-[-0.075em] text-paper">
          EVERTIZ
        </p>
      </div>
    </footer>
  );
}
