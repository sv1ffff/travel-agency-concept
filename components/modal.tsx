"use client";

import { useEffect } from "react";
import { CloseIcon } from "./icons";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};

export default function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-[#0d1b24]/45 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative w-full max-w-lg animate-fadeUp overflow-hidden rounded-[26px] bg-white shadow-[0_40px_90px_-40px_rgba(6,26,40,0.6)]"
      >
        <div className="flex items-center justify-between border-b border-black/5 px-6 py-4">
          <h3 className="font-display text-lg font-extrabold uppercase tracking-tight">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full bg-panel text-ink/70 transition hover:bg-black hover:text-white"
            aria-label="Close"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
