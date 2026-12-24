import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/components/service-data";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore DigitalFort's six digital service divisions, from web properties and asset management to digital marketing.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <p className="eyebrow mb-5 text-white/45">DigitalFort / Services</p>
          <h1 className="display-font max-w-[850px] text-[48px] font-medium leading-[1.02] sm:text-[74px]">Digital expertise.<br /><span className="text-white/45">Human perspective.</span></h1>
          <p className="mt-8 max-w-[520px] text-[14px] leading-7 text-white/55">Connected services for people and organizations building, managing, and navigating their digital presence.</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <SectionHeading eyebrow="Our divisions" title="A focused portfolio of digital solutions." description="Every engagement starts with context. We’ll discuss your goals, relevant platform requirements, and a sensible scope before recommending a path forward." />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.number} className="flex min-h-[275px] flex-col border border-[#e5e5e1] bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-[#92928c]">{service.number} / Division</span>
                <span className="text-[18px] text-[#858580]" aria-hidden="true">↗</span>
              </div>
              <h2 className="display-font mt-10 text-[23px] font-medium leading-tight">{service.title}</h2>
              <p className="mt-3 flex-1 text-[12px] leading-6 text-ash">{service.description}</p>
              <Link href={`/contact?category=${encodeURIComponent(service.shortTitle)}`} className="mt-6 inline-flex w-fit items-center gap-3 border-b border-[#bdbdb7] pb-1 text-[12px] font-semibold transition-colors hover:border-ink">
                Enquire about this division <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 border-l-2 border-[#c9c9c4] pl-4 text-[12px] leading-6 text-ash">Services are subject to availability, applicable laws, and the terms of relevant third-party platforms. We do not facilitate prohibited account transfers or promise monetization, earnings, or specific results.</p>
      </section>
      <CtaBand />
    </>
  );
}
