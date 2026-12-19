import { ArrowRight, Check } from 'lucide-react';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { SectionHeader } from '@/src/components/SectionHeader';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { formatIndex } from '@/src/utils/formatters';

export function InnovationPage() {
  const { t } = useLanguage();
  const { navigateToRequest } = useNavigation();

  return (
    <div>
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <CorporateReveal>
            <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
              {t.innovationPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#061838] max-w-3xl [text-wrap:balance]">
              {t.innovationPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t.innovationPage.subtitle}
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => navigateToRequest('idea')}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors text-center leading-snug cursor-pointer"
              >
                <span>{t.innovationPage.ctaButton}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </CorporateReveal>
        </div>
      </section>

      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {t.innovationPage.pillars.map((pillar, idx) => (
              <StaggerItem key={pillar.title} className="flex">
                <article className="w-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200">
                  <div>
                    <p className="font-mono text-xs font-medium text-[#0066FF] tabular-nums">
                      {formatIndex(idx)}.
                    </p>
                    <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#061838]">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 text-base text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
                    {pillar.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check
                          className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <CorporateReveal>
            <SectionHeader
              eyebrow={t.innovationPage.eyebrow}
              title={t.innovationPage.processTitle}
              subtitle={t.innovationPage.processSubtitle}
            />
          </CorporateReveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.innovationPage.steps.map((step, idx) => (
              <StaggerItem key={step.title} className="flex">
                <div className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
                  <p className="font-mono text-xs font-medium text-[#0066FF] tabular-nums">
                    {formatIndex(idx)}.
                  </p>
                  <h3 className="mt-2.5 font-display text-lg font-semibold text-[#061838]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-[#061838] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <CorporateReveal className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                {t.innovationPage.ctaTitle}
              </h2>
              <p className="mt-2.5 text-base text-slate-300 leading-relaxed">
                {t.innovationPage.ctaBody}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateToRequest('idea')}
              className="w-full md:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors text-center leading-snug shrink-0 cursor-pointer"
            >
              <span>{t.innovationPage.ctaButton}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </CorporateReveal>
        </div>
      </section>
    </div>
  );
}
