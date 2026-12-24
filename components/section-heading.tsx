export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-[650px] text-center" : "max-w-[620px]"}>
      <p className="eyebrow mb-4 text-[#858580]">{eyebrow}</p>
      <h2 className="display-font text-[34px] font-medium leading-[1.08] sm:text-[46px]">{title}</h2>
      {description && <p className="mt-5 max-w-[520px] text-[15px] leading-7 text-[#777772]">{description}</p>}
    </div>
  );
}
