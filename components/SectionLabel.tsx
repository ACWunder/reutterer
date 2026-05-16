interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionLabel({ eyebrow, title, intro, align = 'left', light = false }: Props) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <header className={`${alignCls} max-w-3xl space-y-5`}>
      {eyebrow && (
        <p className={`font-mono text-[11px] uppercase tracking-widest2 ${light ? 'text-canvas/70' : 'text-shellac'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-serif font-light text-[34px] sm:text-[48px] md:text-[58px] leading-[1.05] tracking-tight ${light ? 'text-canvas' : 'text-ink'}`}>
        {title}
      </h2>
      {intro && (
        <p className={`text-[16px] sm:text-[17px] leading-[1.7] ${light ? 'text-canvas/80' : 'text-ebony/85'} max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {intro}
        </p>
      )}
    </header>
  );
}
