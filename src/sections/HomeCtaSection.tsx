import { ArrowRight } from 'lucide-react';
import { CorporateReveal } from '@/src/components/MotionPrimitives';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';

export function HomeCtaSection() {
  const { t } = useLanguage();
  const { navigateToPublicPage, navigateToRequest } = useNavigation();

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <CorporateReveal>
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
                {t.home.cta.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#061838] [text-wrap:balance]">
                {t.home.cta.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.home.cta.body}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => navigateToRequest('service')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.home.cta.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigateToPublicPage('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#061838] bg-white border border-slate-300 hover:border-[#061838] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.home.cta.secondaryCta}</span>
              </button>
            </div>
          </div>
        </CorporateReveal>
      </div>
    </section>
  );
}
