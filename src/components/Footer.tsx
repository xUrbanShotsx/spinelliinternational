import Link from "next/link";
import Wordmark from "./Wordmark";
import { img, offices } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#141414] text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img("tower")} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30 grayscale" />
      <div className="wrap flex min-h-[620px] flex-col justify-between py-12">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="text-[34px]"><Wordmark sub /></Link>
            <p className="mt-8 max-w-[340px] text-white/70">A privately owned international property network — connecting the world&apos;s most discerning buyers with exceptional homes.</p>
          </div>
          <div>
            <p className="eyebrow mb-5 text-white/50">Offices</p>
            <ul className="space-y-2">{offices.slice(0, 7).map((o) => <li key={o.name}><Link href="/offices" className="hover:text-white/60">{o.name}</Link></li>)}</ul>
          </div>
          <div>
            <p className="eyebrow mb-5 text-white/50">&nbsp;</p>
            <ul className="space-y-2">{offices.slice(7).map((o) => <li key={o.name}><Link href="/offices" className="hover:text-white/60">{o.name}</Link></li>)}</ul>
          </div>
          <div>
            <p className="eyebrow mb-5 text-white/50">Follow</p>
            <ul className="space-y-2">{["Instagram", "YouTube", "LinkedIn", "Podcast"].map((s) => <li key={s}><a href="#" className="hover:text-white/60">{s}</a></li>)}</ul>
          </div>
        </div>
        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-white/20 pt-6 md:flex-row">
          <div className="flex gap-8 label"><Link href="/contact">Contact</Link><a href="#">Privacy &amp; Terms</a><a href="#">Site Credits</a></div>
          <p className="label text-white/50">© 2026 Spinelli International</p>
        </div>
      </div>
    </footer>
  );
}
