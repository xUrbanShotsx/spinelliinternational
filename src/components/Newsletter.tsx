"use client";
import { useEffect, useState } from "react";

export default function Newsletter() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("nl")) return;
    const t = setTimeout(() => setOpen(true), 3500);
    return () => clearTimeout(t);
  }, []);
  const close = () => { setOpen(false); sessionStorage.setItem("nl", "1"); };
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4" onClick={close}>
      <div className="relative w-full max-w-[540px] bg-white p-8 md:p-10" onClick={(e) => e.stopPropagation()}>
        <button aria-label="Close" onClick={close} className="absolute right-5 top-5 text-2xl leading-none">×</button>
        <h3 className="h-sub uppercase tracking-[0.4px]">Stay in the loop:</h3>
        <p className="mt-3">The latest listings.<br />The biggest results.<br />All things Spinelli International.</p>
        {done ? <p className="mt-8 eyebrow">Thank you — you&apos;re subscribed.</p> : (
          <form className="mt-6 grid grid-cols-2 gap-3" onSubmit={(e) => { e.preventDefault(); setDone(true); sessionStorage.setItem("nl", "1"); }}>
            <input required className="field-box" placeholder="First Name" />
            <input required className="field-box" placeholder="Last Name" />
            <input required type="email" className="field-box col-span-2" placeholder="Email Address" />
            <div className="col-span-2"><button className="btn" type="submit">Subscribe</button></div>
          </form>
        )}
      </div>
    </div>
  );
}
