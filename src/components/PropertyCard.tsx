import Link from "next/link";
import { fmt, type Listing } from "@/lib/data";

export default function PropertyCard({ l }: { l: Listing }) {
  return (
    <Link href={`/property/${l.slug}`} className="group block">
      <div className="img-zoom relative aspect-[4/3] bg-stone">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={l.image} alt={l.address} loading="lazy" className="h-full w-full object-cover" />
        {l.status !== "buy" && <span className="eyebrow absolute left-4 top-4 bg-white px-3 py-1.5">{l.status === "sold" ? "Sold" : "Project"}</span>}
      </div>
      <div className="mt-4 flex items-center gap-4 label text-ink/80">
        <span>{l.beds} Bed</span><span>{l.baths} Bath</span><span>{l.cars} Car</span><span>{l.size.toLocaleString()}sqm</span>
      </div>
      <h3 className="mt-2 h-sub uppercase">{l.address}</h3>
      <p className="label text-mute">{l.city}, {l.country}</p>
      <p className="mt-1 label">{l.status === "sold" ? "Sold" : fmt(l.price)}</p>
    </Link>
  );
}
