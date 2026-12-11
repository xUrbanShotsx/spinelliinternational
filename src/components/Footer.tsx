import Link from "next/link";
import Wordmark from "./Wordmark";
import { img, offices, regions } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative isolate h-[900px] overflow-hidden bg-black text-white max-lg:h-auto">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img("white", 2400)} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/65" />
      <div className="mx-auto flex h-full max-w-[1536px] flex-col px-5 py-9 md:px-12">
        <div className="flex justify-between">
          <Link href="/" className="text-[20px] leading-none"><Wordmark /></Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-y-10 md:mt-0 lg:grid-cols-[1fr_170px_170px_170px_170px] md:pt-0" style={{ marginTop: "0" }}>
          <div className="hidden lg:block" />
          {regions.map((r) => (
            <div key={r} className="md:pt-0">
              <p className="mb-5 text-[10px] font-medium uppercase tracking-[1.4px]">{r}</p>
              <ul className="space-y-[6px]">
                {offices.filter((o) => o.region === r).map((o) => <li key={o.name}><Link href="/offices" className="text-[10px] font-medium uppercase tracking-[1.4px] text-white/75 hover:text-white">{o.name}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-auto max-lg:mt-24">
          <div className="grid items-start gap-10 border-t border-white/30 pt-10 lg:grid-cols-[1fr_170px_170px_170px_170px]">
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-white/90">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor"><rect x="2" y="2" width="18" height="18" rx="3" /><path d="M2 11h18" /></svg>
            </span>
            <ul className="space-y-[6px] lg:col-start-2">
              {["Instagram", "YouTube", "LinkedIn", "Podcast"].map((s) => <li key={s}><a href="#" className="text-[10px] font-medium uppercase tracking-[1.4px] text-white/75 hover:text-white">{s}</a></li>)}
            </ul>
            <ul className="space-y-[6px]">
              {[["Contact", "/contact"], ["Newsletter", "/contact"], ["Privacy & Terms", "/contact"]].map(([t, h]) => <li key={t}><Link href={h} className="text-[10px] font-medium uppercase tracking-[1.4px] text-white/75 hover:text-white">{t}</Link></li>)}
            </ul>
          </div>
          <div className="mt-12 flex items-center justify-between text-[9px] font-medium uppercase tracking-[1.2px]">
            <p className="flex gap-8"><span>© Spinelli International 2026</span><a href="#">Disclaimer</a></p>
            <a href="#">Site Credits</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
