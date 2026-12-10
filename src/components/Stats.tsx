"use client";
import { useEffect, useRef, useState } from "react";

function Count({ to, suffix, dec = 0 }: { to: number; suffix: string; dec?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => { const p = Math.min((t - t0) / 1800, 1); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toFixed(dec)}{suffix}</span>;
}

export default function Stats() {
  const s = [["Social Views", 54.8, "M+", 1], ["Accounts Reached", 5.5, "M+", 1], ["Profile Visits", 2.8, "M+", 1], ["Website Views", 1.5, "M+", 1]] as const;
  return (
    <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
      {s.map(([l, n, suf, d]) => (
        <div key={l}>
          <p className="eyebrow text-mute">{l}</p>
          <p className="mt-2 text-[44px] leading-[1.1] font-medium md:text-[56px]"><Count to={n} suffix={suf} dec={d} /></p>
        </div>
      ))}
    </div>
  );
}
