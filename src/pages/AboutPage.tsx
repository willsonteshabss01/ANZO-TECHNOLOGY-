import { BrandLogo } from '@/src/components/BrandLogo';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { SectionHeader } from '@/src/components/SectionHeader';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';
import { formatIndex } from '@/src/utils/formatters';

export function AboutPage() {
  const { t, language } = useLanguage();
  const { siteContent } = useSiteConfig();

  const resolveSlotText = (slotId: string, fallback: string) => {
    const slot = siteContent[slotId];
    if (!slot || !slot.published) {
      return fallback;
    }
    const localized = language === 'sw' ? slot.valueSw : slot.valueEn;
    return localized.trim() || fallback;
  };

  const placeholderSlotIds = ['about-milestones', 'about-partnerships'] as const;

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <CorporateReveal className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
                {t.about.eyebrow}
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#061838] [text-wrap:balance]">
                {t.about.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {t.about.subtitle}
              </p>
            </CorporateReveal>
            <CorporateReveal delay={0.1} className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 w-full max-w-[280px]">
                <BrandLogo variant="showcase" />
              </div>
            </CorporateReveal>
          </div>
        </div>
      </section>

      {/* Overview & Story */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <CorporateReveal className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#061838]">
                {t.about.overviewTitle}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.about.overviewBody}
              </p>
            </CorporateReveal>

            <CorporateReveal delay={0.08} className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#061838]">
                {t.about.storyTitle}
              </h2>
              <p className="text-sm font-semibold text-[#0066FF]">
                {t.about.storyLead}
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.about.storyBody}
              </p>

              <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-5">
                <p className="text-xs font-semibold text-slate-500">
                  {t.common.editablePlaceholderLabel} · {t.about.storyPlaceholderTitle}
                </p>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {resolveSlotText('about-milestones', t.about.storyPlaceholderBody)}
                </p>
              </div>
            </CorporateReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem className="flex">
              <div className="w-full rounded-2xl border border-slate-200 bg-white p-8">
                <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
                  {t.about.visionTitle}
                </p>
                <p className="mt-3 font-display text-xl font-semibold text-[#061838] leading-relaxed">
                  {t.about.visionBody}
                </p>
              </div>
            </StaggerItem>

            <StaggerItem className="flex">
              <div className="w-full rounded-2xl border border-slate-200 bg-[#061838] text-white p-8">
                <p className="text-xs font-semibold tracking-wide text-sky-300">
                  {t.about.missionTitle}
                </p>
                <p className="mt-3 font-display text-xl font-semibold text-white leading-relaxed">
                  {t.about.missionBody}
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <CorporateReveal>
            <SectionHeader
              eyebrow={t.about.eyebrow}
              title={t.about.valuesTitle}
              subtitle={t.about.valuesSubtitle}
            />
          </CorporateReveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.about.values.map((val, idx) => (
              <StaggerItem key={val.title} className="flex">
                <div className="w-full rounded-xl border border-slate-200 bg-white p-6">
                  <p className="font-mono text-xs font-medium text-[#0066FF] tabular-nums">
                    {formatIndex(idx)}.
                  </p>
                  <h3 className="mt-2.5 font-display text-lg font-semibold text-[#061838]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Editable Placeholders (Pending Verification) */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <CorporateReveal>
            <SectionHeader
              eyebrow={t.common.editablePlaceholderLabel}
              title={t.about.editableSectionTitle}
              subtitle={t.about.editableSectionSubtitle}
            />
          </CorporateReveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.about.editablePlaceholders.map((slot, idx) => {
              const linkedSlotId = placeholderSlotIds[idx];
              const bodyText = linkedSlotId
                ? resolveSlotText(linkedSlotId, slot.guidance)
                : slot.guidance;
              return (
                <StaggerItem key={slot.slotName} className="flex">
                  <div className="w-full rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] p-6">
                    <p className="text-xs font-semibold text-[#0066FF]">
                      {t.common.editablePlaceholderLabel}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#061838]">
                      {slot.slotName}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {bodyText}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
