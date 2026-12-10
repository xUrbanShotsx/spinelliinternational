"use client";
import Link from "next/link";
import { useState } from "react";
import { offices, regions } from "@/lib/data";

export default function OfficesMap({ full = false }: { full?: boolean }) {
  const [r, setR] = useState<string>("All");
  const [hover, setHover] = useState<string | null>(null);
  const shown = (o: (typeof offices)[number]) => r === "All" || o.region === r;
  const x = (lng: number) => ((lng + 180) / 360) * 100;
  const y = (lat: number) => ((82 - lat) / 142) * 100;
  return (
    <div className={`grid gap-10 ${full ? "" : "lg:grid-cols-[1fr_1.5fr]"} lg:items-center`}>
      <div>
        <div className="flex gap-6 label">
          {["All", ...regions].map((n) => (
            <button key={n} onClick={() => setR(n)} className={`pb-1 border-b ${r === n ? "border-ink" : "border-transparent text-mute"}`}>{n === "All" ? "All" : n}</button>
          ))}
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[18px]">
          {offices.filter(shown).map((o) => (
            <li key={o.name} onMouseEnter={() => setHover(o.name)} onMouseLeave={() => setHover(null)}>
              <Link href="/offices" className="hover:text-mute">{o.name}{o.hq && <sup className="ml-1.5 eyebrow">HQ</sup>}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative aspect-[2/1] w-full overflow-hidden bg-[#e0e0e0]">
        <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(#b7b7b7 1px, transparent 1.2px)", backgroundSize: "14px 14px" }} />
        {offices.map((o) => (
          <span key={o.name} className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${shown(o) ? "opacity-100" : "opacity-15"}`} style={{ left: `${x(o.lng)}%`, top: `${y(o.lat)}%` }}>
            <span className={`block rounded-full bg-ink transition-all ${hover === o.name ? "h-4 w-4" : "h-2.5 w-2.5"}`} />
            {(hover === o.name) && <span className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap bg-white px-2 py-1 eyebrow">{o.name}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
