export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl" data-reveal>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
      <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] text-ice">{title}</h2>
      <p className="mt-4 text-base leading-relaxed text-silver sm:text-lg">{children}</p>
    </div>
  );
}
