import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { SectionHeader } from '@/src/components/SectionHeader';
import { useLanguage } from '@/src/hooks/useLanguage';
import { formatIndex } from '@/src/utils/formatters';

export function HomeWhyAnzoSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#061838] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <CorporateReveal>
          <SectionHeader
            eyebrow={t.home.whyAnzo.eyebrow}
            title={t.home.whyAnzo.title}
            subtitle={t.home.whyAnzo.subtitle}
            dark
          />
        </CorporateReveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.home.whyAnzo.pillars.map((pillar, idx) => (
            <StaggerItem key={pillar.title} className="flex">
              <div className="w-full rounded-xl border border-[#1E3254] bg-[#0B224A] p-6 sm:p-8 hover:border-sky-400/40 transition-colors">
                <p className="font-mono text-xs font-medium text-sky-300 tabular-nums">
                  {formatIndex(idx)}.
                </p>
                <h3 className="mt-2.5 font-display text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
