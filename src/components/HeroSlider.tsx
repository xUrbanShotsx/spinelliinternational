"use client";
import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";
import { img } from "@/lib/data";

const slides = [
  { city: "Dubai", src: img("dubai", 2400) },
  { city: "London", src: img("house", 2400) },
  { city: "Cap Ferrat", src: img("villa2", 2400) },
  { city: "Singapore", src: img("tower", 2400) },
  { city: "New York", src: img("lounge", 2400) },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000); return () => clearInterval(t); }, []);
  return (
    <section className="relative h-[100svh] min-h-[520px] overflow-hidden bg-black text-white">
      {slides.map((s, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={s.city} src={s.src} alt={s.city} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ${n === i ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <h1><Wordmark tone="white" className="w-[260px] md:w-[420px]" /><span className="sr-only">Spinelli International</span></h1>
        <p key={i} className="mt-5 text-[20px] font-normal uppercase leading-none tracking-[0.18em]">{slides[i].city}</p>
      </div>
    </section>
  );
}
