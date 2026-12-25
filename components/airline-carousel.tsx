"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AIRLINES } from "@/lib/data";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "./icons";

export default function AirlineCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);

  const scrollBy = (direction: 1 | -1) => {
    const next = Math.min(Math.max(active + direction, 0), AIRLINES.length - 1);
    setActive(next);
    const node = track.current?.children[next] as HTMLElement | undefined;
    node?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section className="scroll-mt-24 pt-20 md:pt-24">
      <div className="text-center">
        <h2 className="font-display text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold uppercase tracking-[-0.01em]">
          Most popular airlines
        </h2>
        <p className="mx-auto mt-3 max-w-[420px] text-balance text-[13px] leading-relaxed text-muted">
          The world&apos;s leading airlines offer top-notch service, ensuring memorable travel
          experiences for passengers.
        </p>
      </div>

      <div className="relative mt-9">
        <div
          ref={track}
          className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:-mx-12 md:px-12 lg:-mx-16 lg:px-16"
        >
          {AIRLINES.map((airline, index) => {
            const isActive = index === active;
            return (
              <button
                key={airline.name}
                type="button"
                onClick={() => setActive(index)}
                className={`group relative h-[196px] w-[248px] shrink-0 snap-center overflow-hidden rounded-[22px] text-left transition-all duration-500 sm:h-[212px] sm:w-[300px] ${
                  isActive ? "shadow-card ring-2 ring-white" : "opacity-95 hover:opacity-100"
                }`}
                aria-pressed={isActive}
              >
                <Image
                  src={airline.image}
                  alt={airline.name}
                  fill
                  sizes="(max-width: 768px) 250px, 300px"
                  className={`object-cover transition duration-700 ${
                    isActive ? "scale-105" : "scale-100 group-hover:scale-105"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08202f]/80 via-[#08202f]/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-2 p-4">
                  <span>
                    <span className="block text-[13px] font-bold uppercase tracking-[0.05em] text-white">
                      {airline.name}
                    </span>
                    <span className="mt-0.5 block text-[10px] uppercase tracking-[0.18em] text-white/60">
                      {airline.hub}
                    </span>
                  </span>
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full transition ${
                      isActive ? "bg-white text-ink" : "bg-white/20 text-white"
                    }`}
                  >
                    <ArrowUpRightIcon className="size-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Previous airline"
            className="grid size-10 place-items-center rounded-full bg-white text-ink shadow-sm transition hover:bg-ink hover:text-white"
          >
            <ArrowLeftIcon className="size-4" />
          </button>
          <div className="flex items-center gap-1.5">
            {AIRLINES.map((airline, index) => (
              <span
                key={airline.name}
                className={`h-1.5 rounded-full transition-all ${
                  index === active ? "w-6 bg-ink" : "w-1.5 bg-ink/20"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Next airline"
            className="grid size-10 place-items-center rounded-full bg-white text-ink shadow-sm transition hover:bg-ink hover:text-white"
          >
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
