"use client";
import Link from "next/link";
import { useState } from "react";
import { listings } from "@/lib/data";

const slides = listings.filter((l) => l.record);

export default function RecordSlider() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);
  return (
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black text-white">
      {slides.map((s, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={s.slug} src={s.image} alt={s.address} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
      <div className="absolute inset-x-0 bottom-0 wrap pb-12">
        <p className="label mb-5">{i + 1} of {slides.length}</p>
        <Link href={`/property/${slides[i].slug}`}>
          <h3 className="text-[32px] md:text-[44px] leading-[1.15] font-medium uppercase">{slides[i].address}</h3>
          <p className="mt-1 text-[20px]">{slides[i].city}</p>
        </Link>
        <div className="mt-6 flex items-center gap-6">
          <span className="eyebrow border border-white px-3 py-1.5">Sold</span>
          <span className="eyebrow">Record Price</span>
          <div className="ml-auto flex gap-6 label">
            <button onClick={() => go(-1)}>Prev</button><button onClick={() => go(1)}>Next</button>
          </div>
        </div>
      </div>
    </section>
  );
}
