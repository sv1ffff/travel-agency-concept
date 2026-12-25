"use client";

import { useEffect, useState } from "react";
import Modal from "./modal";
import { CloseIcon, MenuIcon } from "./icons";

const LINKS = [
  { label: "Flights", href: "#search" },
  { label: "Hotel", href: "#hotels" },
  { label: "Trains", href: "#trains" },
  { label: "Buses", href: "#buses" },
  { label: "Cabs", href: "#cabs" },
];

export default function SiteNav() {
  const [active, setActive] = useState("Flights");
  const [menu, setMenu] = useState(false);
  const [signIn, setSignIn] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const go = (label: string, href: string) => {
    setActive(label);
    setMenu(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setNotice(`${label} booking opens in the next release of this concept.`);
  };

  return (
    <header className="sticky top-0 z-40 -mx-6 mb-2 bg-panel/85 px-6 backdrop-blur-md md:-mx-12 md:px-12 lg:-mx-16 lg:px-16">
      <div className="flex h-[78px] items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-[15px] font-extrabold tracking-tight text-ink"
          onClick={() => setActive("Flights")}
        >
          Travel agency.
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => go(link.label, link.href)}
              className={`relative py-2 text-[12.5px] font-medium transition ${
                active === link.label ? "text-ink" : "text-ink/55 hover:text-ink"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-0.5 left-0 h-[2px] rounded bg-ink transition-all duration-300 ${
                  active === link.label ? "w-full opacity-100" : "w-0 opacity-0"
                }`}
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSignIn(true)}
            className="rounded-full bg-ink px-5 py-2.5 text-[12px] font-semibold text-white transition hover:bg-black/85"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMenu((current) => !current)}
            className="grid size-10 place-items-center rounded-full bg-white/70 text-ink md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menu}
          >
            {menu ? <CloseIcon className="size-4" /> : <MenuIcon className="size-4" />}
          </button>
        </div>
      </div>

      {menu ? (
        <div className="animate-fadeUp border-t border-black/5 pb-4 pt-2 md:hidden">
          {LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => go(link.label, link.href)}
              className={`flex w-full items-center justify-between border-b border-black/5 py-3 text-left text-sm ${
                active === link.label ? "font-semibold text-ink" : "text-ink/60"
              }`}
            >
              {link.label}
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted">Book</span>
            </button>
          ))}
        </div>
      ) : null}

      {notice ? (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-fadeUp rounded-full bg-ink px-5 py-3 text-xs font-medium text-white shadow-card">
          {notice}
        </div>
      ) : null}

      <Modal open={signIn} onClose={() => setSignIn(false)} title="Sign in">
        <form
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            setSignIn(false);
            setNotice("Member accounts are not connected in this concept preview.");
          }}
        >
          <label className="block">
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">Email</span>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="mt-1 w-full rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">Password</span>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="mt-1 w-full rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-accent"
            />
          </label>
          <button
            type="submit"
            className="mt-1 w-full rounded-full bg-ink py-3 text-sm font-semibold text-white transition hover:bg-black/85"
          >
            Continue
          </button>
          <p className="text-[11px] leading-relaxed text-muted">
            Demo preview: accounts, saved trips and payments are not connected to a live system.
          </p>
        </form>
      </Modal>
    </header>
  );
}
