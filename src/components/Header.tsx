"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";
import { regions } from "@/lib/data";

const property = [
  ["Buy", "/property?s=buy"], ["Sold", "/property?s=sold"], ["Projects", "/property?s=projects"],
  ["Private Viewings", "/contact"], ["Off-Market", "/contact"],
];

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<string | null>(null);
  const home = path === "/";
  const solid = !home || scrolled || open;

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { setOpen(false); setDd(null); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const Item = ({ id, label, items }: { id: string; label: string; items: string[][] }) => (
    <div className="relative" onMouseEnter={() => setDd(id)} onMouseLeave={() => setDd(null)}>
      <button className="label flex items-center gap-1.5 h-[72px]" onClick={() => setDd(dd === id ? null : id)}>
        {label}
        <svg width="8" height="5" viewBox="0 0 8 5" fill="none" stroke="currentColor"><path d="M1 1l3 3 3-3" /></svg>
      </button>
      <div className={`absolute right-0 top-[64px] min-w-[210px] bg-white text-ink py-3 shadow-[0_10px_40px_rgba(0,0,0,.08)] transition-all duration-200 ${dd === id ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"}`}>
        {items.map(([t, h]) => <Link key={t} href={h} className="block px-6 py-2 label hover:bg-mist">{t}</Link>)}
      </div>
    </div>
  );

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "bg-white text-ink border-b border-line" : "bg-transparent text-white border-b border-transparent"}`}>
        <div className="wrap flex h-[72px] items-center justify-between">
          <Link href="/" aria-label="Spinelli International home" className="text-[22px]"><Wordmark /></Link>
          <nav className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-8">
              <Item id="p" label="Property" items={property} />
              <Link href="/sell-with-us" className="label">Sell With Us</Link>
              <Item id="r" label="Region" items={regions.map((r) => [r, `/property?r=${encodeURIComponent(r)}`])} />
            </div>
            <button aria-label="Menu" onClick={() => setOpen(!open)} className="flex h-10 w-8 flex-col items-end justify-center gap-[6px]">
              <span className={`h-px bg-current transition-all ${open ? "w-6 translate-y-[3.5px] rotate-45" : "w-6"}`} />
              <span className={`h-px bg-current transition-all ${open ? "w-6 -translate-y-[3.5px] -rotate-45" : "w-4"}`} />
            </button>
          </nav>
        </div>
      </header>

      <div className={`fixed inset-0 z-40 bg-white pt-[72px] transition-all duration-500 ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}>
        <div className="wrap grid h-full gap-10 overflow-y-auto py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <ul className="space-y-3">
            {[["Buy", "/property?s=buy"], ["Sold", "/property?s=sold"], ["Projects", "/property?s=projects"], ["Sell With Us", "/sell-with-us"], ["Offices", "/offices"], ["Team", "/team"]].map(([t, h], i) => (
              <li key={t} style={{ transitionDelay: `${open ? 120 + i * 60 : 0}ms` }} className={`transition-all duration-700 ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <Link href={h} className="text-[40px] leading-[1.15] font-medium tracking-[0.3px] hover:text-mute md:text-[56px]">{t}</Link>
              </li>
            ))}
          </ul>
          <div>
            <p className="eyebrow mb-4 text-mute">Company</p>
            <ul className="space-y-2.5 text-[18px]">
              {[["About", "/about"], ["News & Media", "/news"], ["Contact", "/contact"]].map(([t, h]) => <li key={t}><Link href={h} className="hover:text-mute">{t}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4 text-mute">Regions</p>
            <ul className="space-y-2.5 text-[18px]">
              {regions.map((r) => <li key={r}><Link href={`/property?r=${encodeURIComponent(r)}`} className="hover:text-mute">{r}</Link></li>)}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
