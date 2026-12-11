import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import RecordSlider from "@/components/RecordSlider";
import OfficesMap from "@/components/OfficesMap";
import PropertySearch from "@/components/PropertySearch";
import Stats from "@/components/Stats";
import Reveal from "@/components/Reveal";
import ArrowLink from "@/components/Arrow";
import { img, news, offices } from "@/lib/data";

const cols = [["Property", "/property", "villa1"], ["Partner With Us", "/partner-with-us", "interior"], ["Projects", "/property?s=projects", "tower"], ["People", "/team", "lounge"]] as const;
const press = ["FINANCIAL TIMES", "Forbes", "Robb Report", "Bloomberg", "The Times", "Wallpaper*", "ARCHITECTURAL DIGEST", "BOSS", "CNBC", "Gulf News", "Tatler", "COUNTRY & TOWN HOUSE", "CNN"];

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* tcdi: statement + story */}
      <section className="wrap bg-white pb-[6px] pt-[100px]">
        <Reveal>
          <h2 className="h-display min-h-[210px] max-w-[739px]">Spinelli International connects Australian buyers to exceptional international projects — backed by more than a decade of New South Wales real estate experience.</h2>
        </Reveal>
        <div className="mt-[45px] grid gap-y-10 lg:grid-cols-[55%_32%] lg:justify-between">
          <div>
            <div className="flex gap-[100px] eyebrow !text-[9px] leading-[22px]"><span>Spinelli International</span><span className="font-normal normal-case !tracking-[0.2px] !text-[11px]">Since 2014</span></div>
            <Reveal className="mt-[110px]">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={img("modern", 1600)} alt="" className="aspect-square w-full object-cover" /></Reveal>
          </div>
          <div>
            <p className="max-w-[430px] text-[12px] leading-[18px]">Spinelli was established in New South Wales over 12 years ago. In 2026 we launched our first program connecting Australian buyers to international projects, partnering with leading developers abroad — beginning with DAMAC — so Australians can access the world’s best new developments with a team they already trust.</p>
            <ArrowLink href="/about" className="mt-12">Our Story</ArrowLink>
            <Reveal className="mt-[120px]">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={img("lounge", 1000)} alt="" className="aspect-[430/526] w-full max-w-[430px] object-cover" /></Reveal>
          </div>
        </div>
      </section>

      {/* cta-columns */}
      <section className="wrap bg-white py-[100px]">
        <Reveal><p className="max-w-[400px] text-[18px] leading-[26px] text-ink/60">We pride ourselves on having the highest acumen in property, marketing, advocacy and negotiation.</p></Reveal>
        <div className="mt-[119px] grid grid-cols-2 gap-x-[50px] gap-y-12 lg:grid-cols-[repeat(4,296px)]">
          {cols.map(([t, h, im], n) => (
            <Reveal key={t} delay={n * 100} className={["", "lg:pt-[1px]", "lg:pt-[4px]", "lg:pt-[9px]"][n]}>
              <Link href={h} className="group block">
                <div className="img-zoom aspect-[296/370] bg-stone">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={img(im, 800)} alt={t} className="h-full w-full object-cover" /></div>
                <p className="eyebrow mt-[29px] !text-[9px]">{t}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <RecordSlider />

      {/* offices-map */}
      <section className="relative h-[900px] overflow-hidden bg-[#ebebeb]">
        <div className="wrap relative z-10 pt-20">
          <h2 className="text-[20px] font-medium leading-[28px]">A connected private network.</h2>
          <p className="mt-5 max-w-[270px] text-[11px] leading-[17px]">With {offices.length} locations across Europe, the Middle East, Asia Pacific and the Americas, Spinelli International gives every campaign the advantage of local market knowledge backed by a wider buyer network. One brand. One database. One standard from appraisal to negotiation.</p>
          <ArrowLink href="/offices" className="mt-6">View All</ArrowLink>
        </div>
        <OfficesMap />
      </section>

      {/* featured */}
      <section className="wrap bg-white pb-[100px] pt-20">
        <h2 className="h-display mb-12">Property done properly.</h2>
        <PropertySearch limit={4} showMore />
      </section>

      {/* tcdibg */}
      <section className="relative isolate bg-white pb-[100px]">
        <div className="relative h-[900px] overflow-hidden bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img("dubai", 2400)} alt="" className="h-full w-full object-cover grayscale" />
          <div className="absolute inset-0 bg-black/25" />
          <h2 className="h-display absolute bottom-[200px] left-5 text-white md:left-12">Act local. Think Global.</h2>
        </div>
        <div className="wrap -mt-[280px] grid gap-10 lg:grid-cols-[30%_56%] lg:justify-between">
          <div className="flex flex-col justify-between">
            <Reveal>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={img("interior", 900)} alt="" className="aspect-square w-full object-cover" /></Reveal>
            <div className="mt-24 md:mt-[200px]">
              <p className="max-w-[320px] text-[11px] leading-[17px]">We believe in the power of collaboration and invite our clients to take the time to connect with us and discover the unique brand experience we offer.</p>
              <ArrowLink href="/contact" className="mt-8">Join</ArrowLink>
            </div>
          </div>
          <Reveal delay={120}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={img("villa3", 1600)} alt="" className="aspect-[753/790] w-full max-w-[753px] object-cover" /></Reveal>
        </div>
      </section>

      {/* social-slider */}
      <section className="wrap bg-white pb-[100px] pt-[90px]">
        <Reveal><h2 className="text-[20px] font-medium leading-[28px]">The Spinelli Advantage.<br />In 2026 alone, Spinelli International generated:</h2></Reveal>
        <div className="mt-[33px]"><Stats /></div>
      </section>

      {/* press */}
      <section className="wrap bg-white pb-[100px]">
        <div className="border-t border-line pt-[112px]">
          <p className="eyebrow !text-[9px]">Selected Press</p>
          <div className="mt-10 grid grid-cols-2 items-center gap-y-10 text-center md:grid-cols-6">
            {press.map((p, i) => <span key={p} className={`px-2 text-[16px] tracking-[0.04em] text-[#9a9a9a] ${i % 3 === 0 ? "font-serif" : i % 3 === 1 ? "font-bold tracking-[0.12em]" : "font-light tracking-[0.1em]"}`}>{p}</span>)}
          </div>
        </div>
      </section>

      {/* news */}
      <section className="wrap bg-white pb-[100px]">
        <div className="flex items-center justify-between border-t border-line pt-6">
          <p className="eyebrow !text-[9px]">The Latest From Us</p>
          <ArrowLink href="/news" className="!text-[9px]">More</ArrowLink>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[31fr_52fr] lg:justify-between">
          <Reveal className="flex flex-col justify-between md:pt-0">
            <div>
              <h3 className="text-[24px] font-medium leading-[28px]">{news[0].title}</h3>
              <span className="chip mt-6">{news[0].tag}</span>
              <p className="mt-6 max-w-[300px] text-[11px] leading-[17px]">{news[0].excerpt}</p>
            </div>
            <ArrowLink href="/news" className="mt-12">Read On</ArrowLink>
          </Reveal>
          <Reveal delay={100}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={news[0].image} alt="" className="aspect-[699/482] w-full object-cover" /></Reveal>
        </div>
        <div className="mt-[55px] grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {news.slice(1).concat(news[0]).map((n, k) => (
            <Reveal key={n.slug + k} delay={k * 90}>
              <Link href="/news" className="group block">
                <div className="img-zoom aspect-[312/260] bg-stone">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={n.image} alt="" className="h-full w-full object-cover" /></div>
                <p className="mt-4 text-[11px] font-medium uppercase leading-[16px] tracking-[1px]">{n.title}</p>
                <span className="chip mt-3">{n.tag}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
