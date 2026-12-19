import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '@/src/assets/brand';
import { AnzoLogoShowcase } from '@/src/components/AnzoLogoShowcase';
import { CORPORATE_EASE } from '@/src/components/MotionPrimitives';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';
import { getMailtoLink, getOfficeWhatsAppLink, getTelLink } from '@/src/utils/contactLinks';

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: CORPORATE_EASE }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#0066FF] tracking-wide">
              {t.home.hero.eyebrow}
            </p>
            <h1 className="mt-3 sm:mt-4 font-display text-[clamp(1.75rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.12] text-[#061838] [text-wrap:balance] break-words">
              {headlineText}
            </h1>
            <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {t.home.hero.subheadline}
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => navigateToRequest('service')}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors text-center leading-snug shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
              >
                <span>{t.home.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigateToPublicPage('services')}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm font-semibold text-[#061838] bg-white border border-slate-300 hover:border-[#061838] hover:bg-slate-50 rounded-lg transition-colors text-center leading-snug shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
              >
                <span>{t.home.hero.secondaryCta}</span>
              </button>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm">
              <a
                href={getOfficeWhatsAppLink(language)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[36px] font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{language === 'sw' ? 'WhatsApp Moja kwa Moja' : 'Chat on WhatsApp'}</span>
              </a>
              <a
                href={getTelLink()}
                className="inline-flex items-center gap-1.5 min-h-[36px] font-medium text-slate-700 hover:text-[#0066FF] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#0066FF]" aria-hidden="true" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
              <a
                href={getMailtoLink('ANZO TECHNOLOGIES Inquiry')}
                className="inline-flex items-center gap-1.5 min-h-[36px] font-medium text-slate-700 hover:text-[#0066FF] transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#0066FF]" aria-hidden="true" />
                <span>{BRAND_INFO.email}</span>
              </a>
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
