import Link from "next/link";
import type { ReactNode } from "react";

export default function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`arrow-link ${className}`}>
      {children}
      <svg viewBox="0 0 26 8" fill="none" stroke="currentColor" strokeWidth="1"><path d="M0 4h25M22 1l3 3-3 3" /></svg>
    </Link>
  );
}
