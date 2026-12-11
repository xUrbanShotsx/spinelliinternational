import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import PropertyCard from "@/components/PropertyCard";
import { fmt, listings } from "@/lib/data";

export function generateStaticParams() { return listings.map((l) => ({ slug: l.slug })); }

export default async function Listing({ params }: PageProps<"/property/[slug]">) {
  const { slug } = await params;
  const l = listings.find((x) => x.slug === slug);
  if (!l) notFound();
  const more = listings.filter((x) => x.slug !== l.slug && x.status === l.status).slice(0, 4);
  return (
    <>
      <Breadcrumbs trail={[["Property", "/property"], [l.address]]} />
      <section className="relative mt-6 h-[80svh] min-h-[480px] bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={l.image} alt={l.address} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="wrap absolute inset-x-0 bottom-10 text-white">
          <p className="eyebrow mb-3">{l.status === "sold" ? "Sold" : l.status === "projects" ? "Project" : "For Sale"}</p>
          <h1 className="h-display lg uppercase">{l.address}</h1>
          <p className="mt-1 text-[20px]">{l.city}, {l.country}</p>
        </div>
      </section>
      <section className="wrap grid gap-14 py-20 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex flex-wrap gap-x-10 gap-y-4 border-y border-line py-5 label">
            <span>{l.beds} Bed</span><span>{l.baths} Bath</span><span>{l.cars} Car</span><span>{l.size.toLocaleString()}sqm</span>
          </div>
          <p className="lead mt-10 text-ink/85">{l.blurb}</p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {l.gallery.map((g, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={g} alt="" className={`w-full object-cover ${i === 0 ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"}`} />
            ))}
          </div>
        </div>
        <aside className="h-fit bg-mist p-8 lg:sticky lg:top-24">
          <p className="eyebrow text-mute">{l.status === "sold" ? "Sold Price" : "Price"}</p>
          <p className="mt-1 text-[32px] font-medium">{fmt(l.price)}</p>
          <form className="mt-8 space-y-3">
            <input className="field-box" placeholder="Full name" /><input className="field-box" type="email" placeholder="Email" /><input className="field-box" placeholder="Phone" />
            <textarea className="field-box" rows={4} placeholder={`I'm interested in ${l.address}`} />
            <button type="button" className="btn w-full">Enquire</button>
          </form>
        </aside>
      </section>
      {more.length > 0 && (
        <section className="wrap pb-[100px]">
          <h2 className="h-display mb-10">More like this</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{more.map((m) => <PropertyCard key={m.slug} l={m} />)}</div>
          <div className="mt-12"><Link href="/property" className="link-u">View All</Link></div>
        </section>
      )}
    </>
  );
}
