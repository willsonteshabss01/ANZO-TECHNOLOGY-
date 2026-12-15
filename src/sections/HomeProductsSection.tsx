import { ArrowRight, Database, ExternalLink, Wallet } from 'lucide-react';
import { useState } from 'react';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { SectionHeader } from '@/src/components/SectionHeader';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';

export function HomeProductsSection() {
  const { t } = useLanguage();
  const { navigateToPublicPage } = useNavigation();
  const { productSettings } = useSiteConfig();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section className="bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <CorporateReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow={t.home.products.eyebrow}
              title={t.home.products.title}
              subtitle={t.home.products.subtitle}
            />
            <button
              type="button"
              onClick={() => navigateToPublicPage('products')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.home.products.viewAllCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </CorporateReveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {t.productsPage.items.map((product) => {
            const isDataCollect = product.id === 'anzo-data-collect';
            const remoteConfig = productSettings[product.id];
            const resolvedExternalUrl = remoteConfig?.externalUrl?.trim() || product.externalUrl;
            const resolvedScreenshotUrl = remoteConfig?.screenshotUrl?.trim() || '';
            const showScreenshot = Boolean(resolvedScreenshotUrl) && !failedImages[product.id];

            return (
              <StaggerItem key={product.id} className="flex">
                <article className="w-full rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="aspect-[16/9] bg-slate-50 border-b border-slate-200 flex flex-col items-center justify-center text-center overflow-hidden">
                    {showScreenshot ? (
                      <img
                        src={resolvedScreenshotUrl}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="p-6 flex flex-col items-center justify-center">
                        <div className="w-12 h-12 rounded-xl bg-[#EEF5FF] text-[#0066FF] flex items-center justify-center">
                          {isDataCollect ? (
                            <Database className="w-6 h-6" aria-hidden="true" />
                          ) : (
                            <Wallet className="w-6 h-6" aria-hidden="true" />
                          )}
                        </div>
                        <p className="mt-3 text-xs font-medium text-slate-500 max-w-xs">
                          {product.screenshotPlaceholderLabel}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#0066FF]">
                        {product.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#061838]">
                        {product.name}
                      </h3>
                      <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                      {resolvedExternalUrl ? (
                        <a
                          href={resolvedExternalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066FF] hover:text-[#0052CC] truncate max-w-[220px]"
                        >
                          <span className="truncate">{resolvedExternalUrl}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500">
                          {product.externalUrlNote}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => navigateToPublicPage('products')}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{t.common.learnMore}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
