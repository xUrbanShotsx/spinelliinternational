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
        <Reveal><p className="eyebrow text-mute">Since 2014</p></Reveal>
        <Reveal delay={120}><p className="lead text-ink/85">Spinelli is a New South Wales real estate business established over 12 years ago. In 2026 we began Spinelli International, our first program connecting Australian buyers to international projects. We partner with leading developers overseas — currently DAMAC — and work with buyers through a referral program, providing local guidance from first enquiry through to settlement.</p></Reveal>
      </section>
      <section className="wrap pb-[120px]"><Stats /></section>
    </>
  );
}
