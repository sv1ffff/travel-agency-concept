import Image from "next/image";
import AirlineCarousel from "@/components/airline-carousel";
import Deals from "@/components/deals";
import HotelShowcase from "@/components/hotel-showcase";
import SearchPanel from "@/components/search-panel";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";

export default function Home() {
  return (
    <main id="top" className="px-3 py-4 sm:px-5 sm:py-6 md:px-6 md:py-9">
      <div className="mx-auto max-w-[1180px] rounded-[28px] bg-panel px-6 pb-6 shadow-[0_50px_120px_-60px_rgba(9,40,62,0.55)] md:rounded-[34px] md:px-12 md:pb-8 lg:px-16">
        <SiteNav />

        <section className="relative pt-6 text-center md:pt-10">
          <p className="eyebrow text-ink/55">Ready take-off</p>
          <h1 className="mx-auto mt-4 max-w-[880px] text-balance font-display text-[clamp(1.95rem,5.1vw,3.9rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.025em] text-ink">
            Convenient online flight booking services
          </h1>
          <div className="relative z-10 mx-auto mt-2 w-[100%] max-w-[880px] animate-float md:mt-4">
            <Image
              src="/img/hero-plane.png"
              alt="Airliner climbing after take-off"
              width={1235}
              height={577}
              priority
              sizes="(max-width: 768px) 92vw, 880px"
              className="h-auto w-full drop-shadow-[0_35px_45px_rgba(16,54,82,0.16)]"
            />
          </div>
        </section>

        <div className="relative z-20 -mt-14 md:-mt-20">
          <SearchPanel />
        </div>

        <Deals />
        <AirlineCarousel />
        <HotelShowcase />
        <SiteFooter />
      </div>
    </main>
  );
}
