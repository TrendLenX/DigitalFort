import type { Metadata } from "next";

export type LegalSection = {
  title: string;
  paragraphs: string[];
};

export function legalMetadata(title: string, description: string): Metadata {
  return { title, description };
}

export function LegalPage({
  title,
  updated = "December 2026",
  intro,
  sections,
}: {
  title: string;
  updated?: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <p className="eyebrow mb-5 text-white/45">DigitalFort / Legal</p>
          <h1 className="display-font max-w-[850px] text-[47px] font-medium leading-[1.03] sm:text-[68px]">{title}</h1>
          <p className="mt-6 text-[11px] text-white/45">Last updated: {updated}</p>
        </div>
      </section>
      <article className="mx-auto max-w-[850px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-11 border-l-2 border-ink bg-[#efefec] px-5 py-4 text-[12px] leading-6 text-[#6f6f6a]">
          These website policies are draft informational content, not legal advice. They must be reviewed and adapted by qualified legal counsel before publication or reliance.
        </div>
        <p className="mb-10 text-[15px] leading-7 text-[#555550]">{intro}</p>
        <div className="divide-y divide-[#e5e5e1]">
          {sections.map((section, index) => (
            <section key={section.title} className="grid gap-4 py-7 sm:grid-cols-[64px_1fr] sm:gap-5">
              <span className="eyebrow pt-1 text-[#999994]">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="display-font text-[22px] font-medium">{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 text-[13px] leading-7 text-[#72726d]">{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
