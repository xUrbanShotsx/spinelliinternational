/* eslint-disable @next/next/no-img-element */
export default function Wordmark({ tone = "black", className = "w-[150px]" }: { tone?: "black" | "white"; className?: string }) {
  return <img src={`/logo-${tone}.png`} alt="Spinelli International" className={`block h-auto ${className}`} />;
}
