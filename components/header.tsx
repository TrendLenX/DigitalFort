"use client";

import Link from "next/link";
import { useState } from "react";
import { Brand } from "@/components/brand";

const links = [
  { href: "/marketplace", label: "Marketplace" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 border-b border-[#eaeae6] bg-paper">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] text-[#5f5f5b] transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="hidden items-center gap-2 bg-ink px-5 py-3 text-[12px] font-medium text-white transition-colors hover:bg-[#343432] sm:inline-flex"
        >
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="grid size-10 place-items-center border border-[#e3e3df] md:hidden"
        >
          <span className="flex flex-col gap-[5px]" aria-hidden="true">
            <span className={`h-px w-[17px] bg-ink transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px w-[17px] bg-ink transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="absolute left-0 right-0 top-full border-b border-[#eaeae6] bg-paper px-5 pb-5 pt-2 shadow-lg md:hidden"
        >
          {[...links, { href: "/contact", label: "Contact" }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-t border-[#eaeae6] py-4 text-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
