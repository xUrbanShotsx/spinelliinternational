import Link from "next/link";
import type { Listing } from "@/lib/data";

export default function PropertyCard({ l, wide = false }: { l: Listing; wide?: boolean }) {
  return (
    <Link href={`/property/${l.slug}`} className="group block">
      <div className={`img-zoom relative bg-stone ${wide ? "aspect-[880/443]" : "aspect-[432/444]"} max-md:aspect-[4/3]`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={l.image} alt={l.address} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 flex gap-5 bg-gradient-to-t from-black/50 to-transparent px-4 pb-3 pt-10 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="eyebrow">{l.beds} Bed</span><span className="eyebrow">{l.baths} Bath</span><span className="eyebrow">{l.cars} Car</span><span className="eyebrow">{l.size}sqm</span>
        </div>
      </div>
      <h3 className="mt-5 text-[11px] font-medium uppercase leading-[18px] tracking-[1.1px]">{l.address}</h3>
      <p className="text-[11px] font-medium uppercase leading-[18px] tracking-[1.1px]">{l.city} {l.country}</p>
    </Link>
  );
}
