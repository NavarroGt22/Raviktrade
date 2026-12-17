export function BrandMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  if (compact) {
    return (
      <span className={`relative grid h-9 w-9 place-items-center ${className}`}>
        <span className="absolute inset-0 rounded-full border border-gold/80" />
        <span className="metal-r font-display text-[1.35rem] font-semibold leading-none">R</span>
      </span>
    );
  }

  return (
    <div className={`relative grid place-items-center ${className}`}>
      <svg className="orbit-a pointer-events-none absolute inset-0" viewBox="0 0 200 200" aria-hidden="true">
        <ellipse
          cx="100"
          cy="100"
          rx="92"
          ry="34"
          fill="none"
          stroke="#D4A537"
          strokeWidth="1.15"
          transform="rotate(-28 100 100)"
        />
      </svg>
      <svg className="orbit-b pointer-events-none absolute inset-0" viewBox="0 0 200 200" aria-hidden="true">
        <ellipse
          cx="100"
          cy="100"
          rx="90"
          ry="32"
          fill="none"
          stroke="#D4A537"
          strokeWidth="0.9"
          opacity="0.72"
          transform="rotate(34 100 100)"
        />
      </svg>
      <svg className="pointer-events-none absolute inset-[7%]" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" fill="none" stroke="#D4A537" strokeWidth="1.3" />
      </svg>
      <span className="orbit-dot" aria-hidden="true" />
      <span className="metal-r is-lg relative font-display font-semibold leading-[0.8] tracking-[-0.06em]">
        R
      </span>
    </div>
  );
}
