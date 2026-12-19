import { ArrowRight, Check, Info } from 'lucide-react';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { SectionHeader } from '@/src/components/SectionHeader';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { formatIndex } from '@/src/utils/formatters';

export function LearningPage() {
  const { t } = useLanguage();
  const { navigateToRequest } = useNavigation();

  return (
    <div>
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <CorporateReveal>
            <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
              {t.learningPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#061838] max-w-3xl [text-wrap:balance]">
              {t.learningPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t.learningPage.subtitle}
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 max-w-2xl flex items-start gap-3">
              <Info className="w-5 h-5 text-[#0066FF] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.learningPage.noteBanner}
              </p>
            </div>
          </CorporateReveal>
        </div>
      </section>

      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <CorporateReveal>
            <SectionHeader
              eyebrow={t.learningPage.eyebrow}
              title={t.learningPage.tracksTitle}
            />
          </CorporateReveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.learningPage.tracks.map((track, idx) => (
              <StaggerItem key={track.id} className="flex">
                <article className="w-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200">
                  <div>
                    <p className="font-mono text-xs font-medium text-[#0066FF] tabular-nums">
                      {formatIndex(idx)}.
                    </p>
                    <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#061838]">
                      {track.title}
                    </h2>
                    <p className="mt-3 text-base text-slate-600 leading-relaxed">
                      {track.description}
                    </p>

                    <ul className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
                      {track.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-100 flex justify-end">
                    <button
                      type="button"
                      onClick={() => navigateToRequest('training', track.title)}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors text-center leading-snug cursor-pointer"
                    >
                      <span>{t.common.requestTraining}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <CorporateReveal>
            <div className="rounded-2xl border border-slate-200 bg-[#061838] text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                  {t.learningPage.ctaTitle}
                </h2>
                <p className="mt-2.5 text-base text-slate-300 leading-relaxed">
                  {t.learningPage.ctaBody}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateToRequest('training')}
                className="w-full md:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors text-center leading-snug shrink-0 cursor-pointer"
              >
                <span>{t.learningPage.ctaButton}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </CorporateReveal>
        </div>
      </section>
    </div>
  );
}
