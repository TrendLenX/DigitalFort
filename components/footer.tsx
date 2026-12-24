import Link from "next/link";
import { Brand } from "@/components/brand";

const legalLinks = [
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/privacy", label: "Privacy" },
  { href: "/legal/refunds", label: "Refunds & disputes" },
  { href: "/legal/agreement", label: "Buyer & seller agreement" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-7 pt-14 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Brand inverse />
            <p className="mt-5 max-w-[320px] text-sm leading-6 text-white/55">
              A considered approach to the digital economy. Built for clarity, guided by responsibility.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-5 text-white/40">Explore</p>
            <div className="grid gap-3 text-[13px] text-white/75">
              <Link href="/marketplace" className="transition-colors hover:text-white">Marketplace</Link>
              <Link href="/services" className="transition-colors hover:text-white">Services</Link>
              <Link href="/about" className="transition-colors hover:text-white">About DigitalFort</Link>
              <Link href="/contact" className="transition-colors hover:text-white">Contact</Link>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-5 text-white/40">Information</p>
            <div className="grid gap-3 text-[13px] text-white/75">
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[11px] leading-5 text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DigitalFort. All rights reserved.</p>
          <p>Demonstration marketplace. No live transactions are available.</p>
        </div>
      </div>
    </footer>
  );
}
