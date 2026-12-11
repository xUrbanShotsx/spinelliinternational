import Breadcrumbs from "@/components/Breadcrumbs";
import OfficesMap from "@/components/OfficesMap";

export const metadata = { title: "Offices | Spinelli International" };

export default function Offices() {
  return (
    <>
    <Breadcrumbs trail={[["Offices"]]} />
    <div className="wrap pb-[100px] pt-[60px]">
      <h1 className="h-display mb-3">Our offices.</h1>
      <p className="mb-14 max-w-[560px] text-[16px] leading-[26px] text-ink/80">Local knowledge, global reach. Find the Spinelli International office nearest you.</p>
      <div className="relative -mx-5 h-[720px] bg-[#ebebeb] md:-mx-12"><OfficesMap /></div>
    </div>
    </>
  );
}
