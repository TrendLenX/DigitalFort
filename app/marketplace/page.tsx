import type { Metadata } from "next";
import { MarketplaceBrowser } from "@/components/marketplace-browser";

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Explore DigitalFort's illustrative digital asset marketplace demonstrations. No live listings or transactions are available.",
};

export default function MarketplacePage() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <p className="eyebrow mb-5 text-white/45">DigitalFort / Marketplace</p>
          <h1 className="display-font max-w-[800px] text-[47px] font-medium leading-[1.02] sm:text-[70px]">A more considered<br />digital marketplace.</h1>
          <div className="mt-8 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-end">
            <p className="max-w-[490px] text-[14px] leading-7 text-white/55">Discover a sample of the digital properties, services, and ideas that shape our marketplace. Every listing below is a demonstration only.</p>
            <span className="eyebrow text-white/40">No live offers or transactions</span>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-3 text-[#858580]">Browse examples</p>
            <h2 className="display-font text-[28px] font-medium">Demonstration listings</h2>
          </div>
          <p className="max-w-[380px] text-[11px] leading-5 text-ash">These fictional examples do not represent available assets, prices, performance, or an invitation to transact.</p>
        </div>
        <MarketplaceBrowser />
      </section>
    </>
  );
}
