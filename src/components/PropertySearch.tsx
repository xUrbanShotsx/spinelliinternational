"use client";
import { useMemo, useState } from "react";
import PropertyCard from "./PropertyCard";
import ArrowLink from "./Arrow";
import { listings, type Status } from "@/lib/data";

const cities = Array.from(new Set(listings.map((l) => l.city))).sort();
const prices = [1000000, 3000000, 5000000, 10000000, 20000000, 30000000, 50000000];

export default function PropertySearch({ initialStatus = "buy", initialRegion = "", limit, showMore }: { initialStatus?: Status; initialRegion?: string; limit?: number; showMore?: boolean }) {
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(0);
  const [bed, setBed] = useState(0);
  const [bath, setBath] = useState(0);
  const [car, setCar] = useState(0);
  const [status, setStatus] = useState<Status>(initialStatus);
  const [sort, setSort] = useState("high");
  const [applied, setApplied] = useState({ q: "", loc: "", min: 0, max: 0, bed: 0, bath: 0, car: 0 });

  const results = useMemo(() => {
    const a = applied;
    const r = listings.filter((l) =>
      l.status === status &&
      (!initialRegion || l.region === initialRegion) &&
      (!a.q || `${l.address} ${l.city} ${l.country}`.toLowerCase().includes(a.q.toLowerCase())) &&
      (!a.loc || l.city === a.loc) && (!a.min || l.price >= a.min) && (!a.max || l.price <= a.max) &&
      l.beds >= a.bed && l.baths >= a.bath && l.cars >= a.car);
    r.sort((x, y) => (sort === "high" ? y.price - x.price : sort === "low" ? x.price - y.price : 0));
    return limit ? r.slice(0, limit) : r;
  }, [applied, status, sort, limit, initialRegion]);

  const num = (set: (n: number) => void) => (e: React.ChangeEvent<HTMLSelectElement>) => set(Number(e.target.value));
  const Sel = ({ children, ...p }: React.SelectHTMLAttributes<HTMLSelectElement>) => (
    <div className="relative">
      <select {...p} className="field pr-5">{children}</select>
      <svg className="pointer-events-none absolute right-0 top-[18px]" width="8" height="5" viewBox="0 0 8 5" fill="none" stroke="currentColor"><path d="M1 1l3 3 3-3" /></svg>
    </div>
  );

  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); setApplied({ q, loc, min, max, bed, bath, car }); }} className="bg-mist p-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-4 lg:grid-cols-[2fr_1fr_1fr_1fr_.7fr_.7fr_.7fr]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1 relative">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search properties" className="field pr-7 placeholder:text-ink" />
            <svg className="absolute right-0 top-3" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor"><circle cx="6" cy="6" r="4.5" /><path d="M9.5 9.5L13 13" /></svg>
          </div>
          <Sel value={loc} onChange={(e) => setLoc(e.target.value)}><option value="">Location</option>{cities.map((c) => <option key={c}>{c}</option>)}</Sel>
          <Sel value={min} onChange={num(setMin)}><option value={0}>Min Price</option>{prices.map((p) => <option key={p} value={p}>US${p / 1e6}M</option>)}</Sel>
          <Sel value={max} onChange={num(setMax)}><option value={0}>Max Price</option>{prices.map((p) => <option key={p} value={p}>US${p / 1e6}M</option>)}</Sel>
          <Sel value={bed} onChange={num(setBed)}><option value={0}>Bed</option>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+</option>)}</Sel>
          <Sel value={bath} onChange={num(setBath)}><option value={0}>Bath</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}</Sel>
          <Sel value={car} onChange={num(setCar)}><option value={0}>Car</option>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}+</option>)}</Sel>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <div className="flex gap-2">
            {(["buy", "sold", "projects"] as Status[]).map((s) => (
              <button type="button" key={s} onClick={() => setStatus(s)} className={`px-3 py-1.5 text-[10px] font-medium tracking-[1.4px] uppercase ${status === s ? "bg-ink text-white" : "bg-stone hover:bg-[#dcdcdc]"}`}>{s}</button>
            ))}
          </div>
          <button className="btn h-8 px-5 text-[10px]" type="submit">Search</button>
        </div>
      </form>

      <div className="mt-6 flex items-center justify-between border-y border-line py-3">
        <span className="label !text-[10px]">{results.length} {results.length === 1 ? "Result" : "Results"}</span>
        <label className="flex items-center gap-4 label">Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="border border-line bg-white px-3 py-2 text-[11px] uppercase tracking-[1px] outline-none">
            <option value="high">Price High</option><option value="low">Price Low</option><option value="feat">Featured</option>
          </select>
        </label>
      </div>

      {results.length ? (
        <div className="mt-[72px] space-y-[45px]">
          {Array.from({ length: Math.ceil(results.length / 2) }, (_, row) => {
            const pair = results.slice(row * 2, row * 2 + 2);
            const flip = row % 2 === 1;
            return (
              <div key={row} className={`grid gap-x-8 gap-y-12 ${flip ? "md:grid-cols-[432fr_880fr]" : "md:grid-cols-[880fr_432fr]"}`}>
                {pair.map((l, k) => <PropertyCard key={l.slug} l={l} wide={flip ? k === 1 : k === 0} />)}
              </div>
            );
          })}
        </div>
      ) : <p className="py-24 text-center text-mute">No properties match your search.</p>}
      {showMore && <div className="mt-[50px]"><ArrowLink href="/property">View All</ArrowLink></div>}
    </div>
  );
}
