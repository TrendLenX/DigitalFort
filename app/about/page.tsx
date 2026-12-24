import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about DigitalFort's mission, vision, and commitment to thoughtful digital solutions with a global outlook.",
};

const values = [
  { number: "01", name: "Integrity", description: "We communicate honestly, set realistic expectations, and value a reputation earned over time." },
  { number: "02", name: "Responsibility", description: "We respect digital ownership, applicable law, and the rules established by third-party platforms." },
  { number: "03", name: "Clarity", description: "We make complex digital decisions easier to understand, one considered conversation at a time." },
  { number: "04", name: "Perspective", description: "We look beyond short-term trends to support sound decisions and sustainable digital growth." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <p className="eyebrow mb-5 text-white/45">DigitalFort / About us</p>
          <h1 className="display-font max-w-[850px] text-[49px] font-medium leading-[1.01] sm:text-[76px]">The digital world,<br /><span className="text-white/45">with perspective.</span></h1>
          <div className="mt-10 grid gap-7 border-t border-white/15 pt-7 md:grid-cols-[1fr_1fr] md:gap-16">
            <p className="text-[15px] leading-7 text-white/70">DigitalFort is a digital asset marketplace and solutions company built around a simple idea: navigating the digital economy should feel more considered.</p>
            <p className="max-w-[480px] text-[13px] leading-7 text-white/45">We connect people with information, services, and a broader view of their digital opportunities—always with respect for ownership, transparency, and the rules that make the digital landscape work.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-28 lg:px-12">
        <SectionHeading eyebrow="Why DigitalFort" title="A more thoughtful kind of digital partner." />
        <div className="grid gap-10 sm:grid-cols-2">
          <div className="border-t border-[#dcdcd7] pt-5">
            <p className="eyebrow text-[#858580]">Our mission</p>
            <h2 className="display-font mt-5 text-[28px] font-medium">Make digital decisions clearer.</h2>
            <p className="mt-4 text-[13px] leading-7 text-ash">Our mission is to bring useful expertise, trustworthy context, and responsible digital solutions together in one considered experience.</p>
          </div>
          <div className="border-t border-[#dcdcd7] pt-5">
            <p className="eyebrow text-[#858580]">Our vision</p>
            <h2 className="display-font mt-5 text-[28px] font-medium">Connect opportunity with integrity.</h2>
            <p className="mt-4 text-[13px] leading-7 text-ash">We envision a more open, globally connected digital economy—one where opportunity grows alongside accountability and informed choice.</p>
          </div>
        </div>
      </section>
      <section className="bg-[#efefec]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-28 lg:px-12">
          <div>
            <SectionHeading eyebrow="What guides us" title="Principles that travel with us." description="Our values shape every conversation, every recommendation, and every decision about the work we take on." />
          </div>
          <div>
            {values.map((value, index) => (
              <div key={value.number} className={`grid grid-cols-[50px_1fr] gap-3 py-5 ${index === 0 ? "border-y" : "border-b"} border-[#d9d9d4] sm:grid-cols-[64px_1fr]`}>
                <span className="eyebrow pt-1 text-[#92928c]">{value.number}</span>
                <div><h3 className="text-[15px] font-semibold">{value.name}</h3><p className="mt-2 max-w-[430px] text-[12px] leading-6 text-ash">{value.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="flex flex-col gap-8 border border-[#e2e2de] bg-white p-7 sm:p-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[610px]">
            <p className="eyebrow mb-4 text-[#858580]">A global outlook</p>
            <h2 className="display-font text-[35px] font-medium leading-tight sm:text-[48px]">Grounded here. Open to the world.</h2>
            <p className="mt-4 text-[13px] leading-7 text-ash">DigitalFort is built with a global ambition: to connect people, ideas, and digital opportunity across borders. We believe international growth should always be matched by care for local laws, platform rules, and the people behind every digital property.</p>
          </div>
          <div className="hidden h-[170px] w-[170px] shrink-0 place-items-center border border-[#e6e6e2] sm:grid">
            <div className="relative grid size-32 place-items-center rounded-full border border-[#c9c9c4]"><span className="absolute size-20 rounded-full border border-[#c9c9c4]" /><span className="absolute h-full w-px bg-[#e2e2de]" /><span className="absolute h-px w-full bg-[#e2e2de]" /><span className="size-2 rounded-full bg-ink" /></div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
