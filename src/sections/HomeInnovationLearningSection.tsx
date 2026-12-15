import { ArrowRight, GraduationCap, Lightbulb } from 'lucide-react';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { SectionHeader } from '@/src/components/SectionHeader';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';

export function HomeInnovationLearningSection() {
  const { t } = useLanguage();
  const { navigateToPublicPage } = useNavigation();

  return (
    <section className="bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <CorporateReveal>
          <SectionHeader
            eyebrow={t.home.innovationLearning.eyebrow}
            title={t.home.innovationLearning.title}
            subtitle={t.home.innovationLearning.subtitle}
          />
        </CorporateReveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StaggerItem className="flex">
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 flex flex-col justify-between hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#EEF5FF] text-[#0066FF] flex items-center justify-center">
                  <Lightbulb className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#061838]">
                  {t.home.innovationLearning.innovationTitle}
                </h3>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {t.home.innovationLearning.innovationBody}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigateToPublicPage('innovation')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
                >
                  <span>{t.home.innovationLearning.innovationCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="flex">
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 flex flex-col justify-between hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#EEF5FF] text-[#0066FF] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#061838]">
                  {t.home.innovationLearning.learningTitle}
                </h3>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {t.home.innovationLearning.learningBody}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigateToPublicPage('learning')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
                >
                  <span>{t.home.innovationLearning.learningCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
}
