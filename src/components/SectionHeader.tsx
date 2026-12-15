interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
}: SectionHeaderProps) {
  const alignmentClasses = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <div className={alignmentClasses}>
      <p
        className={`text-xs font-semibold tracking-wide ${
          dark ? 'text-sky-300' : 'text-[#0066FF]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight [text-wrap:balance] ${
          dark ? 'text-white' : 'text-[#061838]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 text-base leading-relaxed ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
