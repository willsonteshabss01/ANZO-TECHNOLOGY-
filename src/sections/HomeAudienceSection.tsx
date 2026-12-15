import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { SectionHeader } from '@/src/components/SectionHeader';
import { useLanguage } from '@/src/hooks/useLanguage';
import { formatIndex } from '@/src/utils/formatters';

export function HomeAudienceSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <CorporateReveal>
          <SectionHeader
            eyebrow={t.home.audience.eyebrow}
            title={t.home.audience.title}
            subtitle={t.home.audience.subtitle}
          />
        </CorporateReveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.home.audience.groups.map((group, idx) => (
            <StaggerItem key={group.title} className="flex">
              <div className="w-full rounded-xl border border-slate-200 bg-white p-6 hover:border-slate-300 transition-colors">
                <p className="font-mono text-xs font-medium text-[#0066FF] tabular-nums">
                  {formatIndex(idx)}.
                </p>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-[#061838]">
                  {group.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {group.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
