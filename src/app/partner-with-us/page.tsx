import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { img } from "@/lib/data";

export const metadata = { title: "Partner With Us | Spinelli International" };

const steps = [
  ["01", "Partner", "We align with leading developers and agree exclusive or non-exclusive international distribution of their projects."],
  ["02", "Market", "Cinematic creative, regional campaigns and our private buyer network put your inventory in front of qualified Australian buyers."],
  ["03", "Refer", "Buyers are introduced through our referral program, with every lead tracked from first enquiry to handover."],
  ["04", "Close", "Our directors guide each buyer through reservation and sale, while the developer manages contracts and delivery."],
];

export default function Partner() {
  return (
    <>
      <Breadcrumbs trail={[["Partner With Us"]]} />
      <section className="relative mt-6 h-[70svh] min-h-[420px] bg-black text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img("tower", 2200)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="wrap relative flex h-full items-end pb-14"><h1 className="h-display max-w-[680px]">Partner with us. Reach Australian buyers.</h1></div>
      </section>

      <section className="wrap py-[100px]">
        <Reveal><p className="h-display max-w-[760px]">We partner with developers across countries and connect Australian buyers to their projects through a referral program.</p></Reveal>
        <div className="mt-20 grid gap-12 md:grid-cols-4">
          {steps.map(([n, t, d], i) => <Reveal key={n} delay={i * 100}><p className="eyebrow text-mute">{n}</p><h3 className="h-sub mt-3 uppercase">{t}</h3><p className="mt-3 text-ink/75">{d}</p></Reveal>)}
        </div>
      </section>

      <section className="bg-mist py-[100px]">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-mute">Current Partner</p>
            <h2 className="h-display mt-4">DAMAC Properties</h2>
            <p className="mt-6 max-w-[460px] text-[16px] leading-[26px] text-ink/80">Spinelli International is an international sales partner of DAMAC, one of the Middle East&apos;s leading luxury developers. Explore their current projects through our network.</p>
            <a href="/property?s=projects" className="btn mt-8">View Projects</a>
          </Reveal>
          <Reveal delay={120}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={img("dubai", 1400)} alt="DAMAC" className="aspect-[4/3] w-full object-cover" /></Reveal>
        </div>
      </section>

      <section className="wrap py-[100px]">
        <div className="grid gap-14 lg:grid-cols-2">
          <div><h2 className="h-display">Become a partner.</h2><p className="mt-5 max-w-[440px] text-[16px] leading-[26px] text-ink/80">Developers: tell us about your projects and target markets. A director will be in touch within one business day to discuss a referral partnership.</p></div>
          <form className="grid gap-3 sm:grid-cols-2">
            <input className="field-box" placeholder="First name" /><input className="field-box" placeholder="Last name" />
            <input className="field-box" type="email" placeholder="Email" /><input className="field-box" placeholder="Phone" />
            <input className="field-box sm:col-span-2" placeholder="Company / developer" />
            <input className="field-box sm:col-span-2" placeholder="Countries of operation" />
            <textarea className="field-box sm:col-span-2" rows={4} placeholder="Tell us about your projects" />
            <div className="sm:col-span-2"><button type="button" className="btn">Submit</button></div>
          </form>
        </div>
      </section>
    </>
  );
}
