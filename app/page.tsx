import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/components/service-data";

const highlights = [
  { number: "01", title: "Clarity over claims", text: "Straightforward information, transparent limitations, and no promises of guaranteed outcomes." },
  { number: "02", title: "A considered process", text: "Thoughtful guidance at every step, with respect for ownership and platform requirements." },
  { number: "03", title: "Built for what’s next", text: "A long-term perspective on digital assets, emerging opportunities, and responsible growth." },
];

const steps = [
  { number: "01", title: "Tell us what you need", text: "Explore our services or share the digital challenge you’re working through." },
  { number: "02", title: "Get a clearer picture", text: "We’ll discuss your goals, relevant context, and the options worth considering." },
  { number: "03", title: "Move forward thoughtfully", text: "Take your next step with a clear understanding of scope, policies, and expectations." },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto grid min-h-[600px] max-w-[1440px] lg:min-h-[660px] lg:grid-cols-[1.02fr_0.98fr]">
          <div className="flex flex-col justify-center px-5 pb-16 pt-20 sm:px-8 sm:py-24 lg:px-12 lg:py-20">
            <p className="eyebrow fade-up mb-7 flex items-center gap-3 text-white/50">
              <span className="h-px w-8 bg-white/40" /> A global digital asset marketplace
            </p>
            <h1 className="display-font fade-up max-w-[640px] text-[56px] font-medium leading-[0.98] sm:text-[76px] lg:text-[88px]">
              Your digital world, <span className="text-white/45">considered.</span>
            </h1>
            <p className="fade-up-delay mt-7 max-w-[460px] text-[15px] leading-7 text-white/60 sm:text-base">
              DigitalFort brings together digital assets, practical expertise, and a more thoughtful way to build what comes next.
            </p>
            <div className="fade-up-delay mt-9 flex flex-wrap gap-3">
              <Link href="/marketplace" className="bg-white px-5 py-[15px] text-[13px] font-semibold text-ink transition-colors hover:bg-[#deded9]">
                Buy <span className="ml-3 text-[10px] font-normal text-[#656560]">demo only</span>
              </Link>
              <Link href="/contact?category=Marketplace%20information" className="border border-white/30 px-5 py-[15px] text-[13px] font-medium text-white transition-colors hover:border-white">
                Sell <span className="ml-3 text-[10px] text-white/50">enquiry only</span>
              </Link>
              <Link href="/services" className="border border-white/30 px-5 py-[15px] text-[13px] font-medium text-white transition-colors hover:border-white">
                Explore services
              </Link>
            </div>
            <p className="mt-12 text-[11px] tracking-[0.04em] text-white/35">BUY. SELL. SECURE.</p>
          </div>
          <div className="relative min-h-[350px] overflow-hidden border-t border-white/10 bg-[#191918] lg:min-h-full lg:border-l lg:border-t-0">
            <div className="grid-paper absolute inset-0 opacity-70" />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 600 600" role="img" aria-label="Abstract DigitalFort monogram artwork" className="h-[min(78vw,510px)] w-[min(78vw,510px)] max-h-full max-w-full">
                <circle cx="300" cy="300" r="206" fill="none" stroke="#444440" strokeWidth="1" />
                <circle cx="300" cy="300" r="164" fill="none" stroke="#666660" strokeWidth="1" />
                <circle cx="300" cy="300" r="122" fill="none" stroke="#353532" strokeWidth="1" />
                <path d="M300 94v412M94 300h412" stroke="#353532" strokeWidth="1" />
                <path d="M300 178c-67 0-122 55-122 122v122h122c67 0 122-55 122-122V178H300Z" fill="#f4f4f0" />
                <path d="M300 220h80v80c0 44.2-35.8 80-80 80v-80h-80c0-44.2 35.8-80 80-80Z" fill="#191918" />
                <circle cx="300" cy="300" r="246" fill="none" stroke="#fff" strokeOpacity=".16" strokeDasharray="2 10" />
                <circle cx="300" cy="54" r="4" fill="#f4f4f0" />
              </svg>
            </div>
            <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between border-t border-white/15 pt-4 text-[10px] uppercase tracking-[0.16em] text-white/45 sm:bottom-10 sm:left-10 sm:right-10">
              <span>Independent by design</span>
              <span>01 — 03</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-12">
          {[
            ["A considered marketplace", "Curated context, not noise."],
            ["Solutions with substance", "Expertise across the digital landscape."],
            ["A global outlook", "Built to connect ideas and opportunity."],
          ].map(([title, text], index) => (
            <div key={title} className={`flex items-start gap-4 ${index > 0 ? "sm:border-l sm:border-line sm:pl-8" : ""}`}>
              <span className="eyebrow mt-1 text-[#999994]">0{index + 1}</span>
              <div>
                <h2 className="text-[13px] font-semibold">{title}</h2>
                <p className="mt-1 text-[12px] text-ash">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="The marketplace"
            title="Digital assets, with a clearer perspective."
            description="Explore illustrative examples across digital properties and services. Every listing shown here is a demonstration—not an offer or an active transaction."
          />
          <Link href="/marketplace" className="group mb-1 inline-flex w-fit items-center gap-5 border-b border-ink pb-2 text-[13px] font-medium">
            Explore the marketplace <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            { index: "01", title: "Digital properties", text: "Websites, domains, and digital presences to explore.", icon: "◫" },
            { index: "02", title: "Content ecosystems", text: "A considered view of digital publishing and channels.", icon: "⌁" },
            { index: "03", title: "Growth infrastructure", text: "Tools and services that support digital operations.", icon: "↗" },
          ].map((item) => (
            <Link href="/marketplace" key={item.index} className="group border border-[#e5e5e1] bg-white p-7 transition-colors hover:border-[#b7b7b1] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-[#999994]">{item.index} / Collection</span>
                <span className="grid size-10 place-items-center border border-[#e8e8e4] text-[20px] text-[#686863] transition-colors group-hover:bg-ink group-hover:text-white">{item.icon}</span>
              </div>
              <div className="mb-8 mt-12 h-px bg-[#e9e9e5]" />
              <h3 className="display-font text-[23px] font-medium">{item.title}</h3>
              <p className="mt-3 max-w-[280px] text-[13px] leading-6 text-ash">{item.text}</p>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-[11px] text-ash">All marketplace examples are illustrative demonstrations. No purchase or transaction is available.</p>
      </section>

      <section className="bg-[#efefec]">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <SectionHeading eyebrow="What we do" title="Expertise for a changing digital world." description="Six connected service divisions. One thoughtful approach to helping you move forward." />
            <Link href="/services" className="group mb-1 inline-flex w-fit items-center gap-5 border-b border-ink pb-2 text-[13px] font-medium">
              All services <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="mt-12 grid border-l border-t border-[#dcdcd7] sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link key={service.number} href={`/contact?category=${encodeURIComponent(service.shortTitle)}`} className="group min-h-[190px] border-b border-r border-[#dcdcd7] p-6 transition-colors hover:bg-white sm:p-7">
                <div className="flex justify-between">
                  <span className="eyebrow text-[#92928c]">{service.number}</span>
                  <span className="text-[#8b8b85] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                </div>
                <h3 className="mt-9 max-w-[230px] text-[15px] font-semibold">{service.title}</h3>
                <p className="mt-2 text-[12px] text-[#81817c]">Explore this division</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-16 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-28 lg:px-12">
        <div>
          <SectionHeading eyebrow="A straightforward process" title="Good decisions start with good conversations." description="A measured, transparent approach—without the pressure or the promises." />
          <Link href="/contact" className="mt-8 inline-flex items-center gap-4 text-[13px] font-semibold">
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div>
          {steps.map((step, index) => (
            <div key={step.number} className={`grid grid-cols-[56px_1fr] gap-4 py-6 ${index === 0 ? "border-y" : "border-b"} border-[#e2e2de] sm:grid-cols-[74px_1fr]`}>
              <span className="eyebrow pt-1 text-[#a0a09a]">{step.number}</span>
              <div>
                <h3 className="text-[16px] font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-[400px] text-[13px] leading-6 text-ash">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 lg:px-12 lg:py-24">
          <div>
            <p className="eyebrow mb-4 text-white/45">Trust, built in</p>
            <h2 className="display-font max-w-[480px] text-[37px] font-medium leading-[1.1] sm:text-[49px]">Confidence comes from clarity.</h2>
            <p className="mt-5 max-w-[430px] text-[14px] leading-7 text-white/55">We take responsible ownership, honest communication, and third-party platform rules seriously. DigitalFort does not promise absolute security, monetization, or investment outcomes.</p>
          </div>
          <div>
            {highlights.map((item, index) => (
              <div key={item.number} className={`grid grid-cols-[48px_1fr] gap-4 py-6 ${index === 0 ? "border-y" : "border-b"} border-white/15 sm:grid-cols-[62px_1fr]`}>
                <span className="eyebrow pt-1 text-white/35">{item.number}</span>
                <div>
                  <h3 className="text-[14px] font-semibold">{item.title}</h3>
                  <p className="mt-2 max-w-[430px] text-[12px] leading-6 text-white/50">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
