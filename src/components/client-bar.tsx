"use client";

import Image from "next/image";
import { clients } from "@/lib/site";

export function ClientBar() {
  const row = [...clients, ...clients];

  return (
    <section
      aria-label="Selected clients"
      className="drift-host overflow-hidden border-b border-rule bg-paper"
    >
      <div className="wrap flex items-center justify-between border-b border-rule py-4">
        <p className="eyebrow">Trusted by ambitious local brands</p>
        <p className="eyebrow hidden sm:block">16+ partnerships</p>
      </div>
      <div
        className="drift-track flex w-max items-center gap-16 py-8 md:gap-24 md:py-10"
        style={{ ["--drift-duration" as string]: "70s" }}
      >
        {row.map((c, i) => (
          <div
            key={`${c.file}-${i}`}
            className="flex h-9 w-[8rem] shrink-0 items-center justify-center md:w-[10rem]"
          >
            <Image
              src={`/logos/${c.file}.webp`}
              alt={i < clients.length ? c.name : ""}
              width={180}
              height={70}
              className="max-h-9 w-auto max-w-full object-contain opacity-55 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
