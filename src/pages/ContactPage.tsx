import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { BRAND_INFO } from '@/src/assets/brand';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { SectionHeader } from '@/src/components/SectionHeader';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { getMailtoLink, getOfficeWhatsAppLink, getTelLink } from '@/src/utils/contactLinks';

export function ContactPage() {
  const { t, language } = useLanguage();
  const { navigateToRequest } = useNavigation();

  return (
    <div>
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <CorporateReveal>
            <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
              {t.contactPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#061838] max-w-3xl [text-wrap:balance]">
              {t.contactPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t.contactPage.subtitle}
            </p>
          </CorporateReveal>
        </div>
      </section>

      <section className="bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <CorporateReveal>
                <SectionHeader
                  eyebrow={t.contactPage.eyebrow}
                  title={t.contactPage.directChannelsTitle}
                  subtitle={t.contactPage.directChannelsSubtitle}
                />
              </CorporateReveal>

              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <StaggerItem className="flex">
                  <a
                    href={getMailtoLink('ANZO TECHNOLOGIES Inquiry')}
                    className="w-full rounded-xl border border-slate-200 bg-white p-6 hover:border-[#0066FF] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-[#EEF5FF] text-[#0066FF] flex items-center justify-center">
                        <Mail className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="mt-4 text-xs font-semibold text-slate-500">
                        {t.contactPage.emailLabel}
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-[#061838] break-all">
                        {BRAND_INFO.email}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF]">
                      <span>{t.contactPage.emailAction}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </a>
                </StaggerItem>

                <StaggerItem className="flex">
                  <a
                    href={getTelLink()}
                    className="w-full rounded-xl border border-slate-200 bg-white p-6 hover:border-[#0066FF] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-[#EEF5FF] text-[#0066FF] flex items-center justify-center">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="mt-4 text-xs font-semibold text-slate-500">
                        {t.contactPage.phoneLabel}
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-[#061838] tabular-nums">
                        {BRAND_INFO.phoneDisplay}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF]">
                      <span>{t.contactPage.phoneAction}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </a>
                </StaggerItem>

                <StaggerItem className="flex">
                  <a
                    href={getOfficeWhatsAppLink(language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-xl border border-slate-200 bg-white p-6 hover:border-[#0066FF] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-[#EEF5FF] text-[#0066FF] flex items-center justify-center">
                        <MessageSquare className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="mt-4 text-xs font-semibold text-slate-500">
                        {t.contactPage.whatsappLabel}
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-[#061838] tabular-nums">
                        {BRAND_INFO.phoneDisplay}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF]">
                      <span>{t.contactPage.whatsappAction}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </a>
                </StaggerItem>

                <StaggerItem className="flex">
                  <div className="w-full rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-[#EEF5FF] text-[#0066FF] flex items-center justify-center">
                        <MapPin className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="mt-4 text-xs font-semibold text-slate-500">
                        {t.contactPage.locationLabel}
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-[#061838]">
                        {t.contactPage.locationDetail}
                      </p>
                    </div>
                    <p className="mt-5 text-xs text-slate-500">
                      {t.common.brandPositioning}
                    </p>
                  </div>
                </StaggerItem>
              </StaggerGrid>
            </div>

            <CorporateReveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#061838]">
                  {t.contactPage.requestBoxTitle}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {t.contactPage.requestBoxBody}
                </p>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => navigateToRequest('service')}
                    className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors cursor-pointer"
                  >
                    <span>{t.contactPage.requestBoxServiceCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToRequest('training')}
                    className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-semibold text-[#061838] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>{t.contactPage.requestBoxTrainingCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToRequest('idea')}
                    className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-semibold text-[#061838] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>{t.contactPage.requestBoxIdeaCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </CorporateReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
