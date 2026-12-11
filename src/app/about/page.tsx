import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import Stats from "@/components/Stats";
import { img } from "@/lib/data";

export const metadata = { title: "Our Story | Spinelli International" };

export default function About() {
  return (
    <>
      <section className="wrap pb-20 pt-[60px]">
        <h1 className="h-display max-w-[820px]">Built to change how international property is marketed, negotiated and sold.</h1>
      </section>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img("glass", 2400)} alt="" className="h-[70svh] w-full object-cover" />
      <section className="wrap grid gap-12 py-[100px] lg:grid-cols-2">
        <Reveal><p className="eyebrow text-mute">Since 2024</p></Reveal>
        <Reveal delay={120}><p className="lead text-ink/85">Spinelli International connects buyers and sellers across borders. Our offices operate as one connected network, sharing buyers, strategy, creative and market intelligence so every property has a wider field of opportunity. We are privately owned and non-franchised — every office, every agent, one standard.</p></Reveal>
      </section>
      <section className="wrap pb-[120px]"><Stats /></section>
    </>
  );
}
