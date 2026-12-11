"use client";
import { useState } from "react";
import { offices, regions } from "@/lib/data";

const view: Record<string, [number, number, number]> = {
  All: [10, 22, 1], Europe: [8, 46, 3.4], "Middle East": [52, 25, 4], "Asia Pacific": [120, -2, 2.1], Americas: [-85, 30, 1.9],
};
const px = (lng: number) => ((lng + 180) / 360) * 100;
const py = (lat: number) => ((82 - lat) / 160) * 100;

export default function OfficesMap() {
  const [r, setR] = useState("All");
  const [hover, setHover] = useState<string | null>(null);
  const [cx, cy, sc] = view[r];
  const dx = -sc * (px(cx) - 50), dy = -sc * (py(cy) - 50);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-[52%] w-[min(1000px,90%)] -translate-x-[44%] -translate-y-1/2 lg:left-[58%]">
        <div className="relative aspect-[360/160] w-full origin-center transition-transform duration-[1200ms] ease-[cubic-bezier(.6,0,.2,1)]" style={{ transform: `translate(${dx}%, ${dy}%) scale(${sc})` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/world.svg" alt="" className="absolute inset-0 h-full w-full select-none" draggable={false} />
          {offices.map((o) => (
            <button key={o.name} onMouseEnter={() => setHover(o.name)} onMouseLeave={() => setHover(null)} className="absolute" style={{ left: `${px(o.lng)}%`, top: `${py(o.lat)}%`, transform: `translate(-50%,-50%) scale(${1 / sc})` }}>
              <span className="relative block h-[7px] w-[7px] rounded-full bg-ink"><span className="absolute -inset-[5px] rounded-full border border-ink/30" /></span>
              {(hover === o.name || (r !== "All" && o.region === r)) && <span className="eyebrow absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap !text-[9px]">{o.name}</span>}
            </button>
          ))}
        </div>
      </div>
      <ul className="absolute bottom-10 left-5 space-y-[6px] md:left-12">
        {regions.map((n) => (
          <li key={n} className="flex gap-10">
            <button onClick={() => setR(r === n ? "All" : n)} className={`label !text-[10px] ${r === n ? "text-ink" : "text-ink/50"} hover:text-ink`}>{n}</button>
            <span className="label !text-[10px] text-ink/50">{offices.filter((o) => o.region === n).length}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
