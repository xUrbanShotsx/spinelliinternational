"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";
import ArrowLink from "./Arrow";
import { news, regions } from "@/lib/data";

const property: [string, string][] = [["Buy", "/property?s=buy"], ["Sold", "/property?s=sold"], ["Projects", "/property?s=projects"], ["Upcoming Auctions", "/contact"], ["Upcoming Inspections", "/contact"]];

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const home = path === "/";
  const light = home && !scrolled && !open;

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { setOpen(false); setDd(null); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const Drop = ({ id, label, items }: { id: string; label: string; items: [string, string][] }) => (
    <div className="relative" onMouseEnter={() => setDd(id)} onMouseLeave={() => setDd(null)}>
      <button className="label !text-[10px] flex h-[56px] items-center gap-2" onClick={() => setDd(dd === id ? null : id)}>
        {label}
        <svg width="7" height="4" viewBox="0 0 8 5" fill="none" stroke="currentColor" className={`transition-transform ${dd === id ? "rotate-180" : ""}`}><path d="M1 1l3 3 3-3" /></svg>
      </button>
      <ul className={`absolute left-[-6px] top-[48px] min-w-[170px] bg-white py-3 text-ink shadow-[0_6px_30px_rgba(0,0,0,.12)] transition-all duration-200 ${dd === id ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
        {items.map(([t, h]) => <li key={t}><Link href={h} className="block px-4 py-[5px] text-[9px] font-medium uppercase tracking-[1px] hover:text-mute">{t}</Link></li>)}
      </ul>
    </div>
  );

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${light ? "bg-transparent text-white" : "bg-white text-ink"}`}>
        <div className="flex h-[56px] items-center justify-between px-5 md:px-12">
          <Link href="/" aria-label="Spinelli International home"><Wordmark tone={light ? "white" : "black"} className="w-[140px]" /></Link>
          <nav className="flex items-center gap-8">
            <div className="hidden items-center gap-8 md:flex">
              <Drop id="p" label="Property" items={property} />
              <Link href="/partner-with-us" className="label !text-[10px]">Partner With Us</Link>
              <Drop id="r" label="Region" items={regions.map((r) => [r, `/property?r=${encodeURIComponent(r)}`] as [string, string])} />
            </div>
            <button aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="relative h-6 w-6">
              {open ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5 m-auto" stroke="currentColor" fill="none"><path d="M5 5l14 14M19 5L5 19" /></svg>
              ) : (
                <span className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center gap-[5px]"><i className="block h-px w-[18px] bg-current" /><i className="block h-px w-[18px] bg-current" /></span>
              )}
            </button>
          </nav>
        </div>
      </header>

      <div className={`fixed inset-0 z-40 overflow-y-auto bg-white transition-opacity duration-500 ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="mx-auto flex min-h-full max-w-[1536px] flex-col justify-between px-5 pb-10 pt-[96px] md:px-12">
          <div className="grid gap-10 md:grid-cols-[1fr_auto_auto] md:gap-0">
            <div className="hidden md:block" />
            <ul className="space-y-[10px] md:mr-[calc(14vw)]">
              {[["Offices", "/offices"], ["Team", "/team"], ["LinkedIn", "#"], ["Instagram", "#"], ["Podcast", "#"]].map(([t, h]) => <li key={t}><Link href={h} className="label !text-[10px] hover:text-mute">{t}</Link></li>)}
            </ul>
            <ul className="space-y-[6px] md:w-[30vw]">
              {[["About", "/about"], ["Partner With Us", "/partner-with-us"], ["Buy", "/property?s=buy"], ["Sold", "/property?s=sold"], ["Projects", "/property?s=projects"], ["Upcoming Auctions", "/contact"], ["Upcoming Inspections", "/contact"], ["Advocacy", "/about"], ["Media", "/news"], ["Corporate", "/about"]].map(([t, h]) => (
                <li key={t}><Link href={h} className="text-[22px] leading-[32px] tracking-[0.2px] hover:text-mute">{t}</Link></li>
              ))}
            </ul>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-[1fr_1fr] md:items-end">
            <Link href="/news" className="flex max-w-[460px] items-center gap-4 bg-[#f2f2f2] p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={news[0].image} alt="" className="h-[64px] w-[80px] object-cover" />
              <div><span className="chip">Company</span><p className="mt-1 text-[11px] leading-[16px]">{news[0].title}</p><span className="arrow-link mt-2 !text-[9px]">Read More <svg viewBox="0 0 26 8" fill="none" stroke="currentColor"><path d="M0 4h25M22 1l3 3-3 3" /></svg></span></div>
            </Link>
            <div className="md:ml-auto md:w-[500px]">
              <p className="eyebrow mb-3 !text-[9px]">Subscribe to Spinelli News</p>
              {sent ? <p className="eyebrow">Thank you.</p> : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                  <input required type="email" placeholder="Email" className="w-full border-0 border-b border-line bg-transparent py-2 text-[11px] outline-none placeholder:text-ink" />
                  <div className="flex items-center border-b border-line"><input placeholder="Contact Number" className="flex-1 bg-transparent py-2 text-[11px] outline-none placeholder:text-ink" /><button className="eyebrow !text-[9px]">Subscribe</button></div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
