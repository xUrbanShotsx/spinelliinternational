import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { team } from "@/lib/data";

export const metadata = { title: "Team | Spinelli International" };

export default function Team() {
  return (
    <>
      <Breadcrumbs trail={[["Team"]]} />
      <div className="wrap pb-[100px] pt-[60px]">
        <h1 className="h-display mb-14">The people.</h1>
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <div className="aspect-[3/4] overflow-hidden bg-stone">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.photo} alt={p.name} className="h-full w-full object-cover object-top" />
              </div>
              <h3 className="mt-4 text-[11px] font-medium uppercase leading-[18px] tracking-[1.1px]">{p.name}</h3>
              <p className="text-[11px] uppercase leading-[18px] tracking-[1.1px] text-mute">{p.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
