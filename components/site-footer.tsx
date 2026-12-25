import { PlaneIcon } from "./icons";

const COLUMNS = [
  { title: "Book", links: ["Flights", "Hotels", "Trains", "Buses", "Cabs"] },
  { title: "Company", links: ["About us", "Careers", "Press", "Partners"] },
  { title: "Support", links: ["Help centre", "Manage booking", "Refunds", "Contact"] },
];

export default function SiteFooter() {
  return (
    <footer className="mt-20 pb-2 md:mt-24">
      <div className="overflow-hidden rounded-[28px] bg-ink px-6 py-10 text-white md:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-[15px] font-extrabold tracking-tight">Travel agency.</p>
            <p className="mt-3 max-w-[30ch] text-[12.5px] leading-relaxed text-white/55">
              Flights, stays and transfers in 140 cities. One booking, one support line, day or
              night.
            </p>
            <div className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/40">
              <PlaneIcon className="size-4" />
              Ready take-off
            </div>
          </div>
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/40">
                {column.title}
              </p>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <span className="cursor-pointer text-[12.5px] text-white/70 transition hover:text-white">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-9 flex flex-col gap-3 border-t border-white/10 pt-5 text-[11px] text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Travel agency. All rights reserved.</p>
          <p>
            Concept project — sample content, demo fares. No bookings, payments or tickets are
            processed.
          </p>
        </div>
      </div>
    </footer>
  );
}
