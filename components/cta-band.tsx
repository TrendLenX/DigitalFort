import Link from "next/link";

export function CtaBand() {
  return (
    <section className="bg-[#efefec]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-[72px] sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div className="max-w-[590px]">
          <p className="eyebrow mb-4 text-[#858580]">Start a conversation</p>
          <h2 className="display-font text-[36px] font-medium leading-[1.08] sm:text-[48px]">
            A better way to navigate your digital future.
          </h2>
        </div>
        <Link
          href="/contact"
          className="inline-flex w-fit items-center gap-8 border border-ink px-5 py-[15px] text-[13px] font-medium transition-colors hover:bg-ink hover:text-white"
        >
          Talk to our team <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
