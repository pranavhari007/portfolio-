interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  highlight,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 sm:mb-16">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono-code text-[11px] uppercase tracking-[0.24em] text-[#FF6B35]">
          {index}
        </span>
        <span className="h-[1px] w-8 bg-[#FF6B35]/50" aria-hidden="true" />
        <span className="font-mono-code text-[11px] uppercase tracking-[0.24em] text-theme-muted">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-theme-primary">
        {title}
        {highlight && <span className="text-[#FF6B35]"> {highlight}</span>}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-theme-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}
