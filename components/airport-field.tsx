"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AIRPORTS, findAirport } from "@/lib/data";
import { ChevronDownIcon, SearchIcon } from "./icons";

type AirportFieldProps = {
  label: string;
  code: string;
  onChange: (code: string) => void;
};

export default function AirportField({ label, code, onChange }: AirportFieldProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapper = useRef<HTMLDivElement>(null);
  const airport = findAirport(code);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (wrapper.current && !wrapper.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return AIRPORTS;
    return AIRPORTS.filter(
      (item) =>
        item.city.toLowerCase().includes(term) ||
        item.country.toLowerCase().includes(term) ||
        item.code.toLowerCase().includes(term),
    );
  }, [query]);

  return (
    <div ref={wrapper} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="field-ring flex w-full items-center gap-3 rounded-2xl border border-black/[0.06] bg-white px-4 py-2.5 text-left transition hover:border-accent/60"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
            {label}
          </span>
          <span className="mt-1 block truncate text-sm font-semibold text-ink">
            {airport.city}, {airport.country}
          </span>
        </span>
        <ChevronDownIcon className={`size-4 shrink-0 text-ink/40 transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div className="absolute left-0 top-[calc(100%+10px)] z-40 w-[280px] animate-fadeUp overflow-hidden rounded-[20px] border border-black/5 bg-white shadow-card">
          <div className="flex items-center gap-2 border-b border-black/5 px-4 py-3">
            <SearchIcon className="size-4 text-ink/40" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search city or airport"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </div>
          <ul role="listbox" className="max-h-[260px] overflow-y-auto py-1">
            {filtered.map((item) => (
              <li key={item.code}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(item.code);
                    setQuery("");
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition hover:bg-accent-soft ${
                    item.code === code ? "bg-accent-soft/70 font-semibold" : ""
                  }`}
                >
                  <span>
                    <span className="block font-medium">{item.city}</span>
                    <span className="text-xs text-muted">{item.country}</span>
                  </span>
                  <span className="rounded-md bg-panel px-2 py-1 text-[11px] font-semibold tracking-wide text-ink/60">
                    {item.code}
                  </span>
                </button>
              </li>
            ))}
            {filtered.length === 0 ? (
              <li className="px-4 py-6 text-center text-sm text-muted">No airports found</li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
