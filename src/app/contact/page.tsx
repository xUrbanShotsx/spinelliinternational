import Breadcrumbs from "@/components/Breadcrumbs";
import { offices } from "@/lib/data";

export const metadata = { title: "Contact | Spinelli International" };

export default function Contact() {
  return (
    <>
    <Breadcrumbs trail={[["Contact"]]} />
    <div className="wrap grid gap-16 pb-[100px] pt-[60px] lg:grid-cols-2">
      <div>
        <h1 className="h-display">Let&apos;s talk.</h1>
        <p className="mt-6 max-w-[420px] text-[16px] leading-[26px] text-ink/80">Whether you are buying, partnering or exploring, our directors are available across every time zone.</p>
        <ul className="mt-10 grid grid-cols-2 gap-2 text-[16px]">{offices.map((o) => <li key={o.name}>{o.name}</li>)}</ul>
      </div>
      <form className="grid gap-3 sm:grid-cols-2 self-start">
        <input className="field-box" placeholder="First name" /><input className="field-box" placeholder="Last name" />
        <input className="field-box" type="email" placeholder="Email" /><input className="field-box" placeholder="Phone" />
        <select className="field-box sm:col-span-2"><option>I am interested in…</option><option>Buying</option><option>Partnering</option><option>Projects</option></select>
        <textarea className="field-box sm:col-span-2" rows={5} placeholder="Message" />
        <div className="sm:col-span-2"><button type="button" className="btn">Send</button></div>
      </form>
    </div>
    </>
  );
}
