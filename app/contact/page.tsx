import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/components/service-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with DigitalFort to discuss our digital marketplace and professional digital services.",
};

const enquiryOptions = [
  "General enquiry",
  "Marketplace information",
  ...services.map((service) => service.shortTitle),
  "Partnership",
  "Other",
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestedCategory = Array.isArray(params.category) ? params.category[0] : params.category;
  const selectedCategory = enquiryOptions.includes(requestedCategory ?? "") ? requestedCategory : "General enquiry";

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <p className="eyebrow mb-5 text-white/45">DigitalFort / Contact</p>
          <h1 className="display-font max-w-[800px] text-[50px] font-medium leading-[1.02] sm:text-[76px]">Let’s start with<br /><span className="text-white/45">a conversation.</span></h1>
          <p className="mt-7 max-w-[480px] text-[14px] leading-7 text-white/55">Tell us a little about what you’re looking for. We’ll help you find the right place to begin.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1440px] gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-28 lg:px-12">
        <aside>
          <p className="eyebrow mb-4 text-[#858580]">Connect with us</p>
          <h2 className="display-font text-[29px] font-medium">A thoughtful first step.</h2>
          <p className="mt-4 max-w-[340px] text-[13px] leading-7 text-ash">Share your question or area of interest. DigitalFort currently provides this form for demonstration only; it does not send or store information.</p>
          <div className="mt-9 border-t border-[#e2e2de] pt-5">
            <p className="eyebrow text-[#92928c]">Looking for a service?</p>
            <Link href="/services" className="mt-3 inline-flex items-center gap-3 text-[13px] font-semibold">Explore our six divisions <span aria-hidden="true">→</span></Link>
          </div>
          <p className="mt-8 max-w-[320px] border-l-2 border-[#cdcdc8] pl-4 text-[11px] leading-5 text-[#81817c]">No phone or WhatsApp support is advertised on this website.</p>
        </aside>
        <div className="border border-[#e4e4e0] bg-white p-5 sm:p-9">
          <div className="mb-7 border-l-2 border-ink bg-[#f5f5f2] px-4 py-3">
            <p className="text-[12px] font-semibold">Enquiry form preview</p>
            <p className="mt-1 text-[11px] leading-5 text-[#777772]">This form is not connected to a backend. It will not submit, and your information will not be sent or stored.</p>
          </div>
          <form aria-label="Enquiry form preview">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-[12px] font-medium">
                Name
                <input type="text" name="name" placeholder="Your name" autoComplete="name" className="h-12 border border-[#e1e1dc] bg-transparent px-3 text-[13px] font-normal outline-none placeholder:text-[#a1a19b] focus:border-[#777772]" />
              </label>
              <label className="grid gap-2 text-[12px] font-medium">
                Email address
                <input type="email" name="email" placeholder="you@example.com" autoComplete="email" className="h-12 border border-[#e1e1dc] bg-transparent px-3 text-[13px] font-normal outline-none placeholder:text-[#a1a19b] focus:border-[#777772]" />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-[12px] font-medium">
              Enquiry category
              <select name="category" defaultValue={selectedCategory} className="h-12 border border-[#e1e1dc] bg-white px-3 text-[13px] font-normal outline-none focus:border-[#777772]">
                {enquiryOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label className="mt-5 grid gap-2 text-[12px] font-medium">
              Message
              <textarea name="message" rows={5} placeholder="How can we help?" className="resize-y border border-[#e1e1dc] bg-transparent px-3 py-3 text-[13px] font-normal outline-none placeholder:text-[#a1a19b] focus:border-[#777772]" />
            </label>
            <button type="button" disabled className="mt-6 flex w-full cursor-not-allowed items-center justify-between bg-[#bdbdb8] px-5 py-4 text-left text-[12px] font-semibold text-white" aria-describedby="form-status">
              Enquiries are not enabled yet <span aria-hidden="true">↗</span>
            </button>
            <p id="form-status" className="mt-3 text-[10px] leading-5 text-[#888883]">Form submission will be enabled when backend integration is completed.</p>
          </form>
        </div>
      </section>
    </>
  );
}
