"use client";
import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";
import { img } from "@/lib/data";

const slides = [
  { city: "Dubai", src: img("dubai", 2400) },
  { city: "London", src: img("house", 2400) },
  { city: "Cap Ferrat", src: img("villa2", 2400) },
  { city: "Singapore", src: img("tower", 2400) },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000); return () => clearInterval(t); }, []);
  return (
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black text-white">
      {slides.map((s, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={s.city} src={s.src} alt={s.city} className={`absolute inset-0 h-full w-full object-cover grayscale transition-opacity duration-[1600ms] ${n === i ? "opacity-100 kb" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <h1 className="text-[44px] md:text-[72px]"><Wordmark /></h1>
        <p key={i} className="mt-4 text-[13px] font-medium tracking-[0.5em] uppercase animate-[fade_1.2s_ease]">{slides[i].city}</p>
      </div>
      <div className="absolute bottom-8 left-0 right-0 wrap flex items-end justify-between label">
        <span>Scroll</span>
        <div className="flex gap-2">{slides.map((_, n) => <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-px w-8 transition-all ${n === i ? "bg-white" : "bg-white/40"}`} />)}</div>
      </div>
      <style>{`@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
