import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { img, team } from "@/lib/data";

export const metadata = { title: "Team | Spinelli International" };
const pics = ["modern", "lounge", "interior", "kitchen", "bedroom", "white", "glass", "house"] as const;

export default function Team() {
  return (
    <>
    <Breadcrumbs trail={[["Team"]]} />
    <div className="wrap pb-[100px] pt-[60px]">
      <h1 className="h-display mb-14">The people.</h1>
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((p, i) => (
          <Reveal key={p.name} delay={(i % 4) * 90}>
            <div className="aspect-[3/4] overflow-hidden bg-stone">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={img(pics[i], 900)} alt={p.name} className="h-full w-full object-cover grayscale" /></div>
            <h3 className="h-sub mt-4 uppercase">{p.name}</h3>
            <p className="text-ink/70">{p.role}</p>
            <p className="label text-mute">{p.office}</p>
          </Reveal>
        ))}
      </div>
    </div>
    </>
  );
}
