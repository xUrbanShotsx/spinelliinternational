import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { img } from "@/lib/data";

export const metadata = { title: "Sell With Us | Spinelli International" };

export default function Sell() {
  const steps = [["01", "Appraisal", "A private, data-led appraisal informed by live buyer demand across our network."], ["02", "Strategy", "A bespoke campaign — off-market, targeted or open — built around your timeline."], ["03", "Creative", "Cinematic imagery, film and editorial storytelling that sets your property apart."], ["04", "Negotiation", "Advocacy from experienced principals, with every offer managed to the best outcome."]];
  return (
    <>
      <section className="relative h-[70svh] min-h-[420px] bg-black text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img("villa2", 2200)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="wrap relative flex h-full items-end pb-14"><h1 className="h-display max-w-[680px]">Sell with the world&apos;s attention.</h1></div>
      </section>
      <section className="wrap py-[100px]">
        <div className="grid gap-12 md:grid-cols-4">
          {steps.map(([n, t, d], i) => <Reveal key={n} delay={i * 100}><p className="eyebrow text-mute">{n}</p><h3 className="h-sub mt-3 uppercase">{t}</h3><p className="mt-3 text-ink/75">{d}</p></Reveal>)}
        </div>
      </section>
      <section className="bg-mist py-[100px]">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div><h2 className="h-display">Request a private appraisal.</h2><p className="mt-5 max-w-[440px] text-[16px] leading-[26px] text-ink/80">Tell us about your property and a director from your nearest office will be in touch within one business day.</p></div>
          <form className="grid gap-3 sm:grid-cols-2">
            <input className="field-box" placeholder="First name" /><input className="field-box" placeholder="Last name" />
            <input className="field-box" type="email" placeholder="Email" /><input className="field-box" placeholder="Phone" />
            <input className="field-box sm:col-span-2" placeholder="Property address" />
            <textarea className="field-box sm:col-span-2" rows={4} placeholder="Tell us more" />
            <div className="sm:col-span-2"><button type="button" className="btn">Submit</button></div>
          </form>
        </div>
      </section>
    </>
  );
}
