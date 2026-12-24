import Link from "next/link";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="DigitalFort home"
      className={`inline-flex items-center gap-2.5 ${inverse ? "text-white" : "text-ink"}`}
    >
      <span className="grid size-8 place-items-center border border-current">
        <svg viewBox="0 0 20 20" fill="none" className="size-[17px]" aria-hidden="true">
          <path d="M4 3.5h6.1a6.5 6.5 0 1 1 0 13H4v-13Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M7.2 6.7h3a3.3 3.3 0 1 1 0 6.6h-3V6.7Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </span>
      <span className="display-font text-[17px] font-semibold tracking-[-0.055em]">digitalfort</span>
    </Link>
  );
}
