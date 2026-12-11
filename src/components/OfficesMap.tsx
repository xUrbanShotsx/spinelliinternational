"use client";
import { useState } from "react";
import { offices, regions } from "@/lib/data";

const land: number[][][] = [
  [[-168,66],[-130,72],[-95,72],[-62,60],[-55,48],[-70,42],[-81,25],[-97,26],[-97,17],[-87,14],[-78,8],[-92,15],[-105,20],[-118,32],[-125,42],[-125,50],[-140,60]],
  [[-78,8],[-60,10],[-50,0],[-35,-6],[-40,-22],[-58,-38],[-66,-55],[-74,-50],[-72,-20],[-81,-5]],
  [[-10,36],[-9,43],[-2,48],[5,52],[10,58],[20,70],[30,70],[40,66],[40,55],[30,45],[28,41],[22,36],[10,38]],
  [[-17,21],[-10,35],[10,37],[32,31],[43,12],[51,11],[40,-15],[35,-25],[20,-35],[12,-17],[9,4],[-8,4],[-17,14]],
  [[28,41],[40,55],[40,66],[60,70],[100,78],[140,72],[170,66],[160,55],[140,45],[122,30],[120,22],[108,10],[104,1],[98,8],[90,22],[78,8],[72,20],[58,25],[50,30],[36,36]],
  [[36,36],[50,30],[58,25],[56,17],[43,12],[34,28]],
  [[114,-22],[130,-12],[142,-11],[153,-26],[150,-37],[140,-38],[130,-32],[115,-34]],
  [[95,5],[106,-6],[115,-8.7],[120,-9],[105,-3]],
];
const view: Record<string, [number, number, number]> = {
  All: [10, 20, 1], Europe: [8, 47, 1.9], "Middle East": [50, 26, 1.9], "Asia Pacific": [115, 0, 1.6], Americas: [-85, 28, 1.5],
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
          <svg viewBox="0 0 360 160" className="absolute inset-0 h-full w-full">
            {land.map((p, i) => <polygon key={i} points={p.map(([lng, lat]) => `${lng + 180},${82 - lat}`).join(" ")} fill="#f7f7f7" stroke="#f7f7f7" strokeWidth=".6" strokeLinejoin="round" />)}
          </svg>
          {offices.map((o) => (
            <button key={o.name} onMouseEnter={() => setHover(o.name)} onMouseLeave={() => setHover(null)} className="absolute" style={{ left: `${px(o.lng)}%`, top: `${py(o.lat)}%`, transform: `translate(-50%,-50%) scale(${1 / sc})` }}>
              <span className="block h-[7px] w-[7px] rounded-full bg-ink" />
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
