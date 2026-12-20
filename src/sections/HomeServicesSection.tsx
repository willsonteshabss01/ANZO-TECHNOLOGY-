import { ArrowRight } from 'lucide-react';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { SectionHeader } from '@/src/components/SectionHeader';
import { ServiceImageFrame } from '@/src/components/ServiceImageFrame';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';
import { formatIndex } from '@/src/utils/formatters';

export function HomeServicesSection() {
  const { t } = useLanguage();
  const { navigateToPublicPage, navigateToRequest } = useNavigation();
  const { serviceSettings } = useSiteConfig();

  const visibleServices = t.servicesPage.items.filter(
    (service) => serviceSettings[service.id]?.visible !== false
  );

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <CorporateReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow={t.home.services.eyebrow}
              title={t.home.services.title}
              subtitle={t.home.services.subtitle}
            />
            <button
              type="button"
              onClick={() => navigateToPublicPage('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.home.services.viewAllCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </CorporateReveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleServices.map((service, index) => (
            <StaggerItem key={service.id} className="flex">
              <article className="group w-full flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-[#0066FF]/50 hover:-translate-y-0.5 transition-all duration-200">
                <ServiceImageFrame
                  serviceId={service.id}
                  title={service.title}
                  aspectClassName="aspect-[4/3]"
                />

                <div className="flex-1 flex flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-xs font-medium text-[#0066FF] tabular-nums">
                      {formatIndex(index)}.
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#061838] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => navigateToRequest('service', service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#061838] hover:text-[#0066FF] transition-colors cursor-pointer"
                    >
                      <span>{t.common.requestThisService}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
