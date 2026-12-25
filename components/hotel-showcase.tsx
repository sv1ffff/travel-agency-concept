"use client";

import Image from "next/image";
import { useState } from "react";
import { HOTELS, type Hotel } from "@/lib/data";
import Modal from "./modal";
import { HeartIcon, PinIcon, StarIcon } from "./icons";

export default function HotelShowcase() {
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<Hotel | null>(null);
  const [reserved, setReserved] = useState(false);

  const openHotel = (hotel: Hotel) => {
    setSelected(hotel);
    setReserved(false);
  };

  return (
    <section id="hotels" className="scroll-mt-24 pt-20 md:pt-24">
      <div className="text-center">
        <h2 className="font-display text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold uppercase tracking-[-0.01em]">
          Book your hotel.
        </h2>
        <p className="mx-auto mt-3 max-w-[430px] text-balance text-[13px] leading-relaxed text-muted">
          Hand-picked stays with flexible rates, from city-centre suites to overwater villas.
        </p>
      </div>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:items-end">
        {HOTELS.map((hotel, index) => {
          const featured = index === 1;
          return (
            <article
              key={hotel.name}
              className={`group relative overflow-hidden rounded-[24px] ${
                featured ? "h-[420px] md:h-[470px]" : "h-[360px] md:h-[420px]"
              }`}
            >
              <Image
                src={hotel.image}
                alt={hotel.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 340px"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08202f]/45 via-transparent to-transparent" />

              <button
                type="button"
                onClick={() => setLiked((current) => ({ ...current, [hotel.name]: !current[hotel.name] }))}
                aria-label={`Save ${hotel.name}`}
                aria-pressed={Boolean(liked[hotel.name])}
                className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-white/50 bg-white/25 text-white backdrop-blur-md transition hover:bg-white hover:text-ink"
              >
                <HeartIcon className="size-4" filled={Boolean(liked[hotel.name])} />
              </button>

              {featured ? (
                <div className="absolute inset-x-3 bottom-3 rounded-[20px] bg-white/95 p-4 shadow-card backdrop-blur">
                  <p className="font-display text-[17px] font-extrabold uppercase leading-tight tracking-[-0.01em]">
                    {hotel.name}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1 text-accent">
                    {Array.from({ length: hotel.rating }).map((_, starIndex) => (
                      <StarIcon key={starIndex} className="size-3" />
                    ))}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <p className="flex items-center gap-1 text-[11px] text-muted">
                      <PinIcon className="size-3.5" />
                      {hotel.distance}
                    </p>
                    <button
                      type="button"
                      onClick={() => openHotel(hotel)}
                      className="rounded-full bg-ink px-4 py-2 text-[11.5px] font-semibold text-white transition hover:bg-black/85"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-x-3 bottom-3">
                  <div className="glass-bar flex items-center justify-between gap-3 rounded-[16px] px-4 py-3">
                    <p className="text-[12px] font-bold uppercase tracking-[0.04em] text-white">
                      {hotel.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => openHotel(hotel)}
                      className="rounded-full bg-white/90 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-ink transition hover:bg-white"
                    >
                      View
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.name ?? "Hotel"}>
        {selected ? (
          <div className="space-y-4">
            <div className="relative h-[180px] overflow-hidden rounded-[18px]">
              <Image src={selected.image} alt={selected.name} fill sizes="480px" className="object-cover" />
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">{selected.place}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                  <PinIcon className="size-3.5" />
                  {selected.distance}
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-xl font-extrabold">${selected.price}</p>
                <p className="text-[10px] uppercase tracking-wide text-muted">per night</p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2">
              {selected.perks.map((perk) => (
                <li
                  key={perk}
                  className="rounded-full bg-accent-soft px-3 py-1.5 text-[11px] font-medium text-accent-ink"
                >
                  {perk}
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-2xl border border-black/10 px-4 py-3">
                <p className="text-[10px] uppercase tracking-wide text-muted">Check in</p>
                <p className="mt-1 font-semibold">12 Feb 2027</p>
              </div>
              <div className="rounded-2xl border border-black/10 px-4 py-3">
                <p className="text-[10px] uppercase tracking-wide text-muted">Check out</p>
                <p className="mt-1 font-semibold">19 Feb 2027</p>
              </div>
            </div>
            {reserved ? (
              <p className="rounded-2xl bg-accent-soft px-4 py-3 text-xs font-medium text-accent-ink">
                Request recorded in this demo. A live build would hold the room and email a
                confirmation.
              </p>
            ) : (
              <button
                type="button"
                onClick={() => setReserved(true)}
                className="w-full rounded-full bg-ink py-3 text-sm font-semibold text-white transition hover:bg-black/85"
              >
                Reserve · ${selected.price * 7} total
              </button>
            )}
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
