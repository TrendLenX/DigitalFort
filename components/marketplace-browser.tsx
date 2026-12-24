"use client";

import { useMemo, useState } from "react";

const listings = [
  {
    id: "DF-DEMO-001",
    title: "Independent design journal",
    category: "Websites & domains",
    description: "Illustrative editorial website concept with a sample content taxonomy and design system.",
    price: "Demonstration only",
    code: "01 / Editorial",
    motif: "type",
  },
  {
    id: "DF-DEMO-002",
    title: "Digital studio domain concept",
    category: "Websites & domains",
    description: "A sample domain profile showing the kind of context a digital property listing may include.",
    price: "Demonstration only",
    code: "02 / Domain",
    motif: "orbit",
  },
  {
    id: "DF-DEMO-003",
    title: "Creator channel overview",
    category: "Monetized channels",
    description: "Illustrative channel overview for discussion; not an active account or transfer opportunity.",
    price: "Demonstration only",
    code: "03 / Channel",
    motif: "bars",
  },
  {
    id: "DF-DEMO-004",
    title: "Campaign planning framework",
    category: "Advertising solutions",
    description: "A sample advertising operations framework designed to support policy-aware campaign planning.",
    price: "Demonstration only",
    code: "04 / Growth",
    motif: "grid",
  },
  {
    id: "DF-DEMO-005",
    title: "Portfolio management concept",
    category: "Asset management",
    description: "Illustrative digital asset portfolio documentation and stewardship overview.",
    price: "Demonstration only",
    code: "05 / Portfolio",
    motif: "rings",
  },
  {
    id: "DF-DEMO-006",
    title: "Audience strategy outline",
    category: "Digital marketing",
    description: "Sample strategic outline covering audience research, content themes, and review cycles.",
    price: "Demonstration only",
    code: "06 / Strategy",
    motif: "lines",
  },
] as const;

const categories = ["All categories", ...Array.from(new Set(listings.map((listing) => listing.category)))];

function ListingArtwork({ motif }: { motif: string }) {
  return (
    <div className="relative grid h-[190px] place-items-center overflow-hidden bg-[#eeefed]">
      <div className="absolute inset-0 opacity-45" style={{ backgroundImage: "linear-gradient(#d8d9d6 1px, transparent 1px), linear-gradient(90deg, #d8d9d6 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
      {motif === "type" && <div className="relative flex size-[132px] rotate-[-4deg] flex-col justify-between border border-[#bebfbb] bg-[#f9f9f7] p-4 shadow-[8px_8px_0_#d5d6d2]"><span className="eyebrow text-[#777873]">Journal / 2025</span><span className="display-font text-[29px] leading-none">Form<br />follows<br />function.</span><span className="h-px w-full bg-[#bdbeb9]" /></div>}
      {motif === "orbit" && <div className="relative grid size-[142px] place-items-center rounded-full border border-[#b8b9b5]"><div className="absolute size-[96px] rounded-full border border-[#b8b9b5]" /><div className="absolute size-[47px] rounded-full border border-[#b8b9b5]" /><span className="size-2 rounded-full bg-[#41423e]" /><span className="absolute right-[11px] top-[24px] size-2 rounded-full bg-[#777873]" /></div>}
      {motif === "bars" && <div className="relative flex h-[116px] items-end gap-2"><span className="h-[48px] w-7 border border-[#9e9f9a] bg-[#dddeda]" /><span className="h-[73px] w-7 border border-[#9e9f9a] bg-[#d3d4d0]" /><span className="h-[92px] w-7 border border-[#9e9f9a] bg-[#c6c7c2]" /><span className="h-[65px] w-7 border border-[#9e9f9a] bg-[#dddeda]" /><span className="h-[107px] w-7 border border-[#9e9f9a] bg-[#bfc0bb]" /></div>}
      {motif === "grid" && <div className="relative grid grid-cols-3 gap-2">{Array.from({ length: 9 }, (_, i) => <span key={i} className={`size-8 border border-[#aaa] ${[0, 4, 8].includes(i) ? "bg-[#b8b9b4]" : "bg-[#f7f7f5]"}`} />)}</div>}
      {motif === "rings" && <div className="relative grid size-[144px] place-items-center"><span className="absolute size-[140px] rounded-full border border-[#b8b9b5]" /><span className="absolute size-[108px] rounded-full border border-[#b8b9b5]" /><span className="absolute size-[76px] rounded-full border border-[#b8b9b5]" /><span className="absolute size-[42px] rounded-full bg-[#c3c4c0]" /></div>}
      {motif === "lines" && <div className="relative grid gap-3">{["w-32", "w-24", "w-36", "w-28", "w-20"].map((width, i) => <span key={i} className={`block h-px ${width} bg-[#777873]`} />)}</div>}
      <span className="eyebrow absolute bottom-3 right-3 text-[8px] text-[#777873]">DigitalFort / Demo</span>
    </div>
  );
}

export function MarketplaceBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");

  const visibleListings = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return listings.filter((listing) => {
      const matchesCategory = category === "All categories" || listing.category === category;
      const matchesQuery = !normalizedQuery || `${listing.title} ${listing.description} ${listing.category}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <>
      <div className="grid gap-3 border border-[#e5e5e1] bg-white p-3 sm:grid-cols-[1fr_240px] sm:p-4">
        <label className="flex min-h-12 items-center gap-3 border border-[#e5e5e1] px-4">
          <svg viewBox="0 0 20 20" fill="none" className="size-4 shrink-0 text-[#858580]" aria-hidden="true"><circle cx="8.8" cy="8.8" r="5.6" stroke="currentColor" strokeWidth="1.4" /><path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.4" /></svg>
          <span className="sr-only">Search demonstration listings</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search digital assets..." className="w-full bg-transparent text-[13px] outline-none placeholder:text-[#999994]" />
        </label>
        <label className="flex min-h-12 items-center border border-[#e5e5e1] px-4">
          <span className="sr-only">Filter listings by category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full appearance-none bg-transparent text-[13px] outline-none">
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <span className="ml-2 text-[#858580]" aria-hidden="true">⌄</span>
        </label>
      </div>
      <div className="mb-6 mt-4 flex items-center justify-between text-[11px] text-ash">
        <span>{visibleListings.length} demonstration {visibleListings.length === 1 ? "listing" : "listings"}</span>
        <span>All examples are illustrative</span>
      </div>
      {visibleListings.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleListings.map((listing) => (
            <article key={listing.id} className="overflow-hidden border border-[#e4e4e0] bg-white">
              <ListingArtwork motif={listing.motif} />
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow text-[9px] text-[#858580]">{listing.category}</span>
                  <span className="border border-[#deded9] px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-[#6f6f6a]">Demo</span>
                </div>
                <h2 className="display-font mt-4 text-[20px] font-medium">{listing.title}</h2>
                <p className="mt-2 min-h-[56px] text-[12px] leading-5 text-ash">{listing.description}</p>
                <div className="mt-5 flex items-end justify-between border-t border-[#e9e9e5] pt-4">
                  <div><p className="eyebrow text-[8px] text-[#999994]">{listing.code}</p><p className="mt-1 text-[12px] font-medium">{listing.price}</p></div>
                  <span className="text-[10px] text-[#8a8a85]">{listing.id}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-[#d7d7d2] bg-white px-6 py-16 text-center">
          <p className="display-font text-2xl">No matching demonstrations.</p>
          <p className="mt-2 text-[13px] text-ash">Try a different search or select another category.</p>
        </div>
      )}
    </>
  );
}
