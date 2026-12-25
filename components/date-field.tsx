"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarIcon, ChevronDownIcon } from "./icons";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

const formatDate = (date: Date | null) => {
  if (!date) return "Add date";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

type DateFieldProps = {
  label: string;
  value: Date | null;
  onChange: (date: Date) => void;
  align?: "left" | "right";
};

export default function DateField({ label, value, onChange, align = "left" }: DateFieldProps) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => value ?? new Date(2026, 11, 1));
  const wrapper = useRef<HTMLDivElement>(null);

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

  const days = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const start = first.getDay();
    const total = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = Array.from({ length: start }, () => null);
    for (let day = 1; day <= total; day += 1) {
      cells.push(new Date(view.getFullYear(), view.getMonth(), day));
    }
    return cells;
  }, [view]);

  const monthLabel = view.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div ref={wrapper} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="field-ring flex w-full items-center gap-3 rounded-2xl border border-black/[0.06] bg-white px-4 py-2.5 text-left transition hover:border-accent/60"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
            {label}
          </span>
          <span className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink">
            <CalendarIcon className="size-4 shrink-0 text-ink/70" />
            <span className="truncate">{formatDate(value)}</span>
          </span>
        </span>
        <ChevronDownIcon className={`size-4 shrink-0 text-ink/40 transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div
          className={`absolute top-[calc(100%+10px)] z-40 w-[290px] animate-fadeUp rounded-[20px] border border-black/5 bg-white p-4 shadow-card ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
              className="grid size-8 place-items-center rounded-full text-ink/60 transition hover:bg-panel"
              aria-label="Previous month"
            >
              <ChevronDownIcon className="size-4 rotate-90" />
            </button>
            <p className="text-sm font-semibold">{monthLabel}</p>
            <button
              type="button"
              onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
              className="grid size-8 place-items-center rounded-full text-ink/60 transition hover:bg-panel"
              aria-label="Next month"
            >
              <ChevronDownIcon className="size-4 -rotate-90" />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase tracking-wide text-muted">
            {WEEKDAYS.map((day, index) => (
              <span key={`${day}-${index}`}>{day}</span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              if (!day) return <span key={`empty-${index}`} />;
              const selected = value ? sameDay(day, value) : false;
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => {
                    onChange(day);
                    setOpen(false);
                  }}
                  className={`grid size-9 place-items-center rounded-xl text-[13px] font-medium transition ${
                    selected
                      ? "bg-accent text-white shadow-sm"
                      : "text-ink/80 hover:bg-accent-soft hover:text-accent-ink"
                  }`}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
