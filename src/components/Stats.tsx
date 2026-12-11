"use client";
import { useEffect, useRef, useState } from "react";

const rows: [string, number][] = [["Social Views", 54.8], ["Accounts Reached", 5.5], ["Profile Visits", 2.8], ["Website Views", 1.5]];

export default function Stats() {
  const ref = useRef<HTMLDListElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => { const x = Math.min((t - t0) / 1600, 1); setP(1 - Math.pow(1 - x, 3)); if (x < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <dl ref={ref} className="grid max-w-[420px] grid-cols-[170px_1fr] gap-y-0">
      {rows.map(([l, n]) => (
        <div key={l} className="contents">
          <dt className="eyebrow !text-[9px] leading-[20px]">{l}</dt>
          <dd className="text-[11px] font-medium leading-[20px] tracking-[0.5px]">{(n * p).toFixed(1)}M+</dd>
        </div>
      ))}
    </dl>
  );
}
