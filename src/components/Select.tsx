"use client";
import { useEffect, useRef, useState } from "react";

export type Option = { value: string | number; label: string };

export default function Select({ value, onChange, options, variant = "line", align = "left", className = "" }: {
  value: string | number; onChange: (v: string) => void; options: Option[]; variant?: "line" | "box"; align?: "left" | "right"; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = options.find((o) => String(o.value) === String(value)) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", down); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between gap-3 text-left text-[12px] uppercase tracking-[1px] text-ink ${variant === "line" ? `h-10 border-b ${open ? "border-ink" : "border-[#bdbdbd]"}` : "h-11 border border-[#d4d4d4] bg-white px-4"}`}>
        <span className="truncate">{current?.label}</span>
        <svg width="8" height="5" viewBox="0 0 8 5" fill="none" stroke="currentColor" className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}><path d="M1 1l3 3 3-3" /></svg>
      </button>
      <ul role="listbox" className={`absolute z-30 mt-px max-h-[280px] min-w-full overflow-y-auto bg-white py-2 shadow-[0_8px_30px_rgba(0,0,0,.12)] transition-all duration-150 ${align === "right" ? "right-0" : "left-0"} ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
        {options.map((o) => {
          const on = String(o.value) === String(current?.value);
          return (
            <li key={o.value} role="option" aria-selected={on}>
              <button type="button" onClick={() => { onChange(String(o.value)); setOpen(false); }}
                className={`block w-full whitespace-nowrap px-4 py-[6px] text-left text-[10px] font-medium uppercase tracking-[1.1px] hover:bg-mist ${on ? "text-ink" : "text-ink/60"}`}>
                {o.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
