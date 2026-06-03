type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  inverse = false
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="mb-4 inline-flex rounded-full bg-gold/35 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#785a00]">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-[var(--font-heading)] text-3xl font-extrabold leading-tight md:text-5xl ${
          inverse ? "text-white" : "text-near-black"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-base leading-7 md:text-lg ${inverse ? "text-white/72" : "text-muted"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
