import { Suspense } from "react";
import PropertySearch from "@/components/PropertySearch";
import type { Status } from "@/lib/data";

export const metadata = { title: "Property | Spinelli International" };

async function Results({ searchParams }: Pick<PageProps<"/property">, "searchParams">) {
  const sp = await searchParams;
  const s = Array.isArray(sp.s) ? sp.s[0] : sp.s;
  const r = (Array.isArray(sp.r) ? sp.r[0] : sp.r) ?? "";
  const status: Status = s === "sold" || s === "projects" ? s : "buy";
  return (
    <>
      <h1 className="h-display lg mb-10">{r ? `Property in ${r}` : "Property done properly."}</h1>
      <PropertySearch key={`${status}-${r}`} initialStatus={status} initialRegion={r} />
    </>
  );
}

export default function Property({ searchParams }: PageProps<"/property">) {
  return (
    <div className="wrap min-h-[80vh] pb-[100px] pt-[140px]">
      <Suspense fallback={<h1 className="h-display lg mb-10">Property done properly.</h1>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
