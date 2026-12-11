"use client";
import { useState } from "react";
import Select from "./Select";

const options = [{ value: "", label: "I am interested in…" }, { value: "Buying", label: "Buying" }, { value: "Partnering", label: "Partnering" }, { value: "Projects", label: "Projects" }];

export default function InterestSelect({ className = "" }: { className?: string }) {
  const [v, setV] = useState("");
  return <div className={className}><input type="hidden" name="interest" value={v} /><Select variant="box" value={v} onChange={setV} options={options} /></div>;
}
