import Image from "next/image";
import { DEALS } from "@/lib/data";
import { ArrowUpRightIcon } from "./icons";

export default function Deals() {
  const [feature, ...cards] = DEALS;

  return (
    <section id="deals" className="scroll-mt-24 pt-16 md:pt-24">
      <div className="text-center">
        <h2 className="font-display text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold uppercase tracking-[-0.01em]">
          Top flight deals
        </h2>
        <p className="mx-auto mt-3 max-w-[430px] text-balance text-[13px] leading-relaxed text-muted">
          Discover top flight deals for elite travel experiences at unprecedented prices.
        </p>
      </div>

      <div className="mt-9 grid gap-4 md:grid-cols-[1.55fr_1fr_1fr]">
        <article className="group flex flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_20px_50px_-40px_rgba(12,46,70,0.5)] md:h-[318px] md:flex-row">
          <div className="relative h-[180px] w-full shrink-0 sm:h-[200px] md:h-full md:w-[40%]">
            <Image
              src={feature.image}
              alt="Cabin interior of a long-haul airliner"
              fill
              sizes="(max-width: 768px) 100vw, 260px"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col justify-center gap-3 p-6 md:p-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              {feature.tag}
            </p>
            <h3 className="font-display text-[19px] font-extrabold uppercase leading-[1.15] tracking-[-0.01em]">
              {feature.title}
            </h3>
            <p className="max-w-[26ch] text-[12.5px] leading-relaxed text-muted">{feature.body}</p>
            <button
              type="button"
              className="mt-1 w-fit rounded-full bg-accent px-5 py-2 text-[11.5px] font-semibold text-white transition hover:bg-accent-dark"
            >
              {feature.label}
            </button>
          </div>
        </article>

        {cards.map((card) => (
          <article
            key={card.title}
            className="group relative h-[280px] overflow-hidden rounded-[24px] md:h-[318px]"
          >
            <Image
              src={card.image}
              alt={card.title}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b2436]/70 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 right-16 text-[13px] font-bold uppercase tracking-[0.06em] text-white">
              {card.label}
            </p>
            <button
              type="button"
              aria-label={`Open ${card.label}`}
              className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-accent text-white shadow-lg transition group-hover:bg-white group-hover:text-ink"
            >
              <ArrowUpRightIcon className="size-4" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
