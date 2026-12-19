import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '@/src/assets/brand';
import { CorporateReveal } from '@/src/components/MotionPrimitives';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { getMailtoLink, getOfficeWhatsAppLink, getTelLink } from '@/src/utils/contactLinks';

export function HomeCtaSection() {
  const { t, language } = useLanguage();
  const { navigateToPublicPage, navigateToRequest } = useNavigation();

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <CorporateReveal>
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10 lg:p-14 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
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

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => navigateToRequest('service')}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.home.cta.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToPublicPage('contact')}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#061838] bg-white border border-slate-300 hover:border-[#061838] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.home.cta.secondaryCta}</span>
                </button>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              <a
                href={getOfficeWhatsAppLink(language)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 inline-flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>WhatsApp ({BRAND_INFO.phoneDisplay})</span>
              </a>
              <a
                href={getTelLink()}
                className="min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-[#061838] hover:border-[#0066FF] inline-flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm font-semibold transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#0066FF]" aria-hidden="true" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
              <a
                href={getMailtoLink('ANZO TECHNOLOGIES Inquiry')}
                className="min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-[#061838] hover:border-[#0066FF] md:col-span-2 lg:col-span-1 inline-flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#0066FF]" aria-hidden="true" />
                <span className="break-all">{BRAND_INFO.email}</span>
              </a>
            </div>
          </div>
        </CorporateReveal>
      </div>
    </section>
  );
}
