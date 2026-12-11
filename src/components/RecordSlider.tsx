"use client";
import Link from "next/link";
import { useState } from "react";
import { listings } from "@/lib/data";

const slides = listings.filter((l) => l.record);

export default function RecordSlider() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);
  const s = slides[i];
  return (
    <section className="relative h-[100svh] min-h-[520px] overflow-hidden bg-black text-white">
      {slides.map((x, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={x.slug} src={x.image} alt={x.address} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
      <h2 className="absolute left-5 top-[80px] text-[20px] font-medium leading-[28px] md:left-12">{s.address}, {s.city}</h2>
      <div className="absolute inset-x-5 bottom-8 flex flex-wrap items-center gap-x-10 gap-y-3 md:inset-x-12">
        <p className="eyebrow !text-[9px]">{i + 1} of {slides.length}</p>
        <Link href={`/property/${s.slug}`} className="eyebrow !text-[9px]">{s.address}</Link>
        <span className="text-[11px]">{s.city}</span>
        <div className="flex gap-6 eyebrow !text-[9px]"><button onClick={() => go(-1)}>Prev</button><button onClick={() => go(1)}>Next</button></div>
        <span className="eyebrow !text-[9px] bg-white px-3 py-1 text-ink md:ml-auto">Sold</span>
        <span className="eyebrow !text-[9px] border border-white/70 px-3 py-1">Suburb Record</span>
      </div>
    </section>
  );
}
