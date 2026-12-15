import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { AnzoLogoShowcase } from '@/src/components/AnzoLogoShowcase';
import { CORPORATE_EASE } from '@/src/components/MotionPrimitives';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';

export function HomeHeroSection() {
  const { t, language } = useLanguage();
  const { navigateToPublicPage, navigateToRequest } = useNavigation();
  const { siteContent } = useSiteConfig();

  const brandSlot = siteContent['brand-statement'];
  const headlineText =
    brandSlot && brandSlot.published
      ? (language === 'sw' ? brandSlot.valueSw : brandSlot.valueEn).trim() || t.home.hero.headline
      : t.home.hero.headline;

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: CORPORATE_EASE }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#0066FF] tracking-wide">
              {t.home.hero.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.1] text-[#061838] [text-wrap:balance]">
              {headlineText}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {t.home.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigateToRequest('service')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
              >
                <span>{t.home.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigateToPublicPage('services')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#061838] bg-white border border-slate-300 hover:border-[#061838] hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
              >
                <span>{t.home.hero.secondaryCta}</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: CORPORATE_EASE }}
            className="lg:col-span-6"
          >
            <AnzoLogoShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
