import { CorporateReveal } from '@/src/components/MotionPrimitives';
import { useLanguage } from '@/src/hooks/useLanguage';

export function HomeIntroSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <CorporateReveal className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
              {t.home.intro.eyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#061838] [text-wrap:balance]">
              {t.home.intro.title}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
              {t.home.intro.body}
            </p>
          </CorporateReveal>

          <CorporateReveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
                {t.home.intro.philosophyTitle}
              </p>
              <blockquote className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#061838] leading-snug [text-wrap:balance]">
                “{t.home.intro.philosophyQuote}”
              </blockquote>
              <p className="mt-4 pt-4 border-t border-slate-200 text-sm text-slate-600 leading-relaxed">
                {t.home.intro.philosophyNote}
              </p>
            </div>
          </CorporateReveal>
        </div>
      </div>
    </section>
  );
}
