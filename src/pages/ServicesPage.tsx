import { ArrowRight, Check } from 'lucide-react';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { ServiceImageFrame } from '@/src/components/ServiceImageFrame';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';
import { formatIndex } from '@/src/utils/formatters';

export function ServicesPage() {
  const { t } = useLanguage();
  const { navigateToRequest } = useNavigation();
  const { serviceSettings } = useSiteConfig();

  const visibleServices = t.servicesPage.items.filter(
    (service) => serviceSettings[service.id]?.visible !== false
  );

  return (
    <div>
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <CorporateReveal>
            <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
              {t.servicesPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#061838] max-w-3xl [text-wrap:balance]">
              {t.servicesPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t.servicesPage.subtitle}
            </p>
          </CorporateReveal>
        </div>
      </section>

      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {visibleServices.map((service, index) => (
              <StaggerItem key={service.id} className="flex">
                <article className="group w-full rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:border-[#0066FF]/40 hover:-translate-y-0.5 transition-all duration-200">
                  <ServiceImageFrame
                    serviceId={service.id}
                    title={service.title}
                    aspectClassName="aspect-[16/10]"
                  />

                  <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-xs font-medium text-[#0066FF] tabular-nums">
                          {formatIndex(index)}.
                        </span>
                        <span className="text-xs text-slate-500">
                          {t.common.locationLabel}
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#061838]">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base text-slate-600 leading-relaxed">
                        {service.description}
                      </p>

                      <div className="mt-6 pt-5 border-t border-slate-100">
                        <p className="text-xs font-semibold text-[#061838]">
                          {t.servicesPage.deliverablesHeading}
                        </p>
                        <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                              <Check
                                className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={() => navigateToRequest('service', service.title)}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors text-center leading-snug shrink-0 cursor-pointer"
                      >
                        <span>{t.common.requestThisService}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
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
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#061838]">
                  {t.servicesPage.bottomCtaTitle}
                </h2>
                <p className="mt-2 text-base text-slate-600 leading-relaxed">
                  {t.servicesPage.bottomCtaBody}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateToRequest('service')}
                className="w-full md:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors text-center leading-snug shrink-0 cursor-pointer"
              >
                <span>{t.servicesPage.bottomCtaButton}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </CorporateReveal>
        </div>
      </section>
    </div>
  );
}
