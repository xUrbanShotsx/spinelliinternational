import Link from "next/link";

export default function Breadcrumbs({ trail }: { trail: [string, string?][] }) {
  return (
    <nav className="wrap pt-[100px] label !text-[10px] text-ink/80" aria-label="Breadcrumb">
      <ul className="flex gap-2">
        {[["Corporate", "/about"], ["International", "/"], ...trail].map(([t, h], i, a) => (
          <li key={t} className="flex gap-2">
            {h && i < a.length - 1 ? <Link href={h} className="hover:text-mute">{t}</Link> : <span>{t}</span>}
            {i < a.length - 1 && <span>&gt;</span>}
          </li>
        ))}
      </ul>
    </nav>
  );
}
