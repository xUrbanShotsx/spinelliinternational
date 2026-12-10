import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import RecordSlider from "@/components/RecordSlider";
import OfficesMap from "@/components/OfficesMap";
import PropertySearch from "@/components/PropertySearch";
import Stats from "@/components/Stats";
import Reveal from "@/components/Reveal";
import { img, news, offices } from "@/lib/data";

const cols = [
  ["Property", "/property", "villa1"], ["Sell With Us", "/sell-with-us", "interior"], ["Projects", "/property?s=projects", "tower"], ["People", "/team", "lounge"],
] as const;

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="bg-white pt-[100px]">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="eyebrow text-mute">The Deal</p>
            <h2 className="h-display lg mt-6 max-w-[560px]">Since 2024</h2>
            <p className="lead mt-8 max-w-[560px] text-ink/80">Spinelli International is a privately owned, non-franchised real estate network across Europe, the Middle East, Asia Pacific and the Americas — connected by one brand, one buyer network and one standard of execution.</p>
            <Link href="/about" className="link-u mt-10">Our Story</Link>
          </Reveal>
          <Reveal delay={150}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img("modern", 1400)} alt="" className="aspect-[4/3] w-full object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-[100px]">
        <div className="wrap">
          <Reveal><p className="h-display lg max-w-[760px] text-mute/90">We pride ourselves on having the highest acumen in international property, marketing, advocacy and negotiation.</p></Reveal>
          <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cols.map(([t, h, im], n) => (
              <Reveal key={t} delay={n * 120} className={n % 2 ? "lg:mt-16" : ""}>
                <Link href={h} className="group block">
                  <div className="img-zoom aspect-[3/4] bg-stone">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(im, 1000)} alt={t} className="h-full w-full object-cover" />
                  </div>
                  <p className="label mt-4">{t}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RecordSlider />

      <section className="bg-stone py-20">
        <div className="wrap">
          <Reveal>
            <h2 className="h-display lg max-w-[560px]">A connected private network.</h2>
            <p className="mt-6 max-w-[620px] text-[16px] leading-[26px] text-ink/80">With {offices.length} locations across four regions, Spinelli International gives every campaign the advantage of local market knowledge backed by a wider global buyer network. One brand. One database. One standard from appraisal to negotiation.</p>
            <Link href="/offices" className="link-u mt-8">View All</Link>
          </Reveal>
          <div className="mt-14"><OfficesMap /></div>
        </div>
      </section>

      <section className="bg-white pb-[100px] pt-20">
        <div className="wrap">
          <Reveal><h2 className="h-display mb-10">Property done properly.</h2></Reveal>
          <PropertySearch limit={4} showMore />
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-black py-[140px] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img("dubai", 2200)} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50 grayscale" />
        <div className="wrap">
          <Reveal>
            <h2 className="h-display lg max-w-[640px]">Act local,<br />Think global.</h2>
            <p className="lead mt-8 max-w-[520px] text-white/80">We believe in the power of collaboration and invite our clients to take the time to connect with us and discover the unique brand experience we offer.</p>
            <Link href="/contact" className="btn light mt-10">Join</Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-[100px]">
        <div className="wrap">
          <Reveal><h2 className="h-display mb-3">The Spinelli Advantage.</h2><p className="mb-14 text-[16px]">In 2026 alone, Spinelli International generated:</p></Reveal>
          <Stats />
        </div>
      </section>

      <section className="bg-white pb-[100px]">
        <div className="wrap">
          <p className="eyebrow mb-8 text-mute">Selected Press</p>
          <div className="flex flex-wrap items-center gap-x-14 gap-y-6 text-[22px] font-light tracking-[0.12em] text-ink/70">
            {["FINANCIAL TIMES", "Forbes", "Robb Report", "Bloomberg", "The Australian", "Wallpaper*"].map((p) => <span key={p}>{p}</span>)}
          </div>
        </div>
      </section>

      <section className="bg-white pb-[120px]">
        <div className="wrap">
          <div className="mb-10 flex items-end justify-between"><h2 className="h-display">The latest from us</h2><Link href="/news" className="link-u">More</Link></div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {news.map((n, k) => (
              <Reveal key={n.slug} delay={k * 100}>
                <Link href="/news" className="group block">
                  <div className="img-zoom aspect-[4/3] bg-stone">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={n.image} alt="" className="h-full w-full object-cover" /></div>
                  <p className="eyebrow mt-5 text-mute">{n.tag}</p>
                  <h3 className="h-sub mt-2">{n.title}</h3>
                  <p className="mt-3 text-ink/70">{n.excerpt}</p>
                  <span className="link-u mt-4">Read On</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
