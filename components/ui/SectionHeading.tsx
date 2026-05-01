type SectionHeadingProps = {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
};

export function SectionHeading({
  label,
  title,
  subtitle,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-14 ${centered ? "text-center" : ""}`}>
      {label && (
        <span className="mb-3 inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold tracking-widest text-indigo-400 uppercase">
          {label}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-slate-50 md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 md:text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
