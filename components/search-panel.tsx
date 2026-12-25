"use client";

import { useState } from "react";
import AirportField from "./airport-field";
import DateField from "./date-field";
import { PlaneIcon, SearchIcon, SwapIcon } from "./icons";
import { buildFlights, findAirport, type FlightResult } from "@/lib/data";

type TripType = "one-way" | "round" | "multi";

const TABS: { id: TripType; label: string }[] = [
  { id: "one-way", label: "One Way" },
  { id: "round", label: "Round Trip" },
  { id: "multi", label: "Multi City" },
];

const DEFAULT_DEPART = new Date(2027, 0, 12);
const DEFAULT_RETURN = new Date(2027, 0, 19);

export default function SearchPanel() {
  const [trip, setTrip] = useState<TripType>("one-way");
  const [from, setFrom] = useState("CAI");
  const [to, setTo] = useState("FCO");
  const [depart, setDepart] = useState<Date | null>(DEFAULT_DEPART);
  const [back, setBack] = useState<Date | null>(DEFAULT_RETURN);
  const [secondFrom, setSecondFrom] = useState("FCO");
  const [secondTo, setSecondTo] = useState("CDG");
  const [secondDate, setSecondDate] = useState<Date | null>(new Date(2027, 0, 16));
  const [results, setResults] = useState<FlightResult[] | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setResults(null);
    setSelected(null);
  };

  const search = () => {
    setBusy(true);
    setSelected(null);
    window.setTimeout(() => {
      setResults(buildFlights(from, to, depart ? depart.toISOString().slice(0, 10) : ""));
      setBusy(false);
    }, 550);
  };

  const route = `${findAirport(from).city} → ${findAirport(to).city}`;
  const dateLabel = depart
    ? depart.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    : "";

  return (
    <div id="search" className="relative z-30 mx-auto w-full max-w-[1060px] scroll-mt-28">
      <div className="rounded-[26px] bg-white p-3 shadow-card sm:p-4">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-1 pb-3">
          {TABS.map((tab) => {
            const active = trip === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setTrip(tab.id);
                  setResults(null);
                }}
                className={`shrink-0 rounded-full px-4 py-2 text-[12px] font-semibold transition ${
                  active
                    ? "bg-accent text-white shadow-sm"
                    : "bg-accent-soft/70 text-accent-ink hover:bg-accent-soft"
                }`}
                aria-pressed={active}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid items-center gap-2 lg:grid-cols-[1.1fr_auto_1.1fr_0.92fr_0.92fr_auto]">
          <AirportField label="From" code={from} onChange={(code) => { setFrom(code); setResults(null); }} />
          <button
            type="button"
            onClick={swap}
            aria-label="Swap origin and destination"
            className="mx-auto grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink transition hover:rotate-180 hover:bg-accent hover:text-white"
          >
            <SwapIcon className="size-4" />
          </button>
          <AirportField label="To" code={to} onChange={(code) => { setTo(code); setResults(null); }} />
          <DateField label="Departure" value={depart} onChange={(date) => { setDepart(date); setResults(null); }} />
          {trip === "one-way" ? (
            <div className="hidden rounded-2xl border border-dashed border-black/10 px-4 py-2.5 lg:block">
              <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                Return
              </span>
              <span className="mt-1 block text-sm font-medium text-muted">Not needed</span>
            </div>
          ) : (
            <DateField
              label="Return"
              value={back}
              align="right"
              onChange={(date) => { setBack(date); setResults(null); }}
            />
          )}
          <button
            type="button"
            onClick={search}
            className="mt-1 flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white transition hover:bg-accent-dark active:scale-[0.98] lg:mt-0 lg:size-14 lg:px-0"
            aria-label="Search flights"
          >
            {busy ? (
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            ) : (
              <SearchIcon className="size-5" />
            )}
            <span className="lg:hidden">Search flights</span>
          </button>
        </div>

        {trip === "multi" ? (
          <div className="mt-2 grid items-center gap-2 border-t border-black/5 pt-3 lg:grid-cols-[1.1fr_auto_1.1fr_0.92fr_1fr]">
            <AirportField label="Leg 2 · From" code={secondFrom} onChange={setSecondFrom} />
            <span className="mx-auto grid size-9 place-items-center rounded-full bg-accent-soft text-accent-ink">
              <PlaneIcon className="size-4" />
            </span>
            <AirportField label="Leg 2 · To" code={secondTo} onChange={setSecondTo} />
            <DateField label="Leg 2 · Departure" value={secondDate} align="right" onChange={setSecondDate} />
            <p className="hidden text-xs text-muted lg:block">Add up to 4 legs</p>
          </div>
        ) : null}
      </div>

      {results ? (
        <div className="mt-4 animate-fadeUp rounded-[26px] bg-white p-4 shadow-card sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
            <p className="text-sm font-semibold">
              {results.length} flights · {route} · {dateLabel}
            </p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Sample availability</p>
          </div>
          <ul className="mt-3 space-y-2">
            {results.map((flight) => {
              const active = selected === flight.code;
              return (
                <li
                  key={flight.code}
                  className={`flex flex-wrap items-center gap-4 rounded-[18px] border px-4 py-3 transition ${
                    active ? "border-accent bg-accent-soft/50" : "border-black/5 hover:border-accent/50"
                  }`}
                >
                  <div className="flex min-w-[150px] items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-full bg-panel text-ink/70">
                      <PlaneIcon className="size-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{flight.airline}</span>
                      <span className="text-[11px] uppercase tracking-wide text-muted">{flight.code}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg font-bold">{flight.depart}</span>
                    <span className="relative block h-[2px] w-14 rounded bg-black/10">
                      <span className="absolute -top-[3px] right-0 size-2 rounded-full bg-accent" />
                    </span>
                    <span className="font-display text-lg font-bold">{flight.arrive}</span>
                  </div>
                  <p className="text-xs text-muted">
                    {flight.duration} · {flight.stops}
                  </p>
                  <div className="ml-auto flex items-center gap-3">
                    <span className="font-display text-lg font-extrabold">${flight.price}</span>
                    <button
                      type="button"
                      onClick={() => setSelected(flight.code)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                        active ? "bg-ink text-white" : "bg-accent text-white hover:bg-accent-dark"
                      }`}
                    >
                      {active ? "Held" : "Select"}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 px-1 text-[11px] text-muted">
            Fares shown are demo data for this concept build — no payment is taken and no ticket is issued.
          </p>
        </div>
      ) : null}
    </div>
  );
}
