import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { news } from "@/lib/data";

export const metadata = { title: "News | Spinelli International" };

export default function News() {
  return (
    <>
    <Breadcrumbs trail={[["News"]]} />
    <div className="wrap pb-[100px] pt-[60px]">
      <h1 className="h-display mb-14">The latest from us.</h1>
      <div className="grid gap-10 md:grid-cols-2">
        {news.map((n, i) => (
          <Reveal key={n.slug} delay={(i % 2) * 100}>
            <article className="group">
              <div className="img-zoom aspect-[16/10] bg-stone">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={n.image} alt="" className="h-full w-full object-cover" /></div>
              <p className="eyebrow mt-5 text-mute">{n.tag}</p>
              <h2 className="mt-2 text-[24px] leading-[32px] font-medium">{n.title}</h2>
              <p className="mt-3 max-w-[520px] text-ink/70">{n.excerpt}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
    </>
  );
}
