import { ArrowRight, Database, ExternalLink, Image as ImageIcon, Wallet } from 'lucide-react';
import { useState } from 'react';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';

export function ProductsPage() {
  const { t } = useLanguage();
  const { navigateToRequest } = useNavigation();
  const { productSettings } = useSiteConfig();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div>
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <CorporateReveal>
            <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
              {t.productsPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#061838] max-w-3xl [text-wrap:balance]">
              {t.productsPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t.productsPage.subtitle}
            </p>
          </CorporateReveal>
        </div>
      </section>

      <section className="bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {t.productsPage.items.map((product) => {
              const isDataCollect = product.id === 'anzo-data-collect';
              const remoteConfig = productSettings[product.id];
              const resolvedExternalUrl = remoteConfig?.externalUrl?.trim() || product.externalUrl;
              const resolvedScreenshotUrl = remoteConfig?.screenshotUrl?.trim() || '';
              const showScreenshot = Boolean(resolvedScreenshotUrl) && !failedImages[product.id];
              const hasExternalUrl = Boolean(resolvedExternalUrl);

              return (
                <StaggerItem key={product.id} className="flex">
                  <article className="w-full rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200">
                    <div>
                      <div className="aspect-[16/10] bg-slate-50 border-b border-slate-200 flex flex-col items-center justify-center text-center overflow-hidden">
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
                          <div className="p-8 flex flex-col items-center justify-center">
                            <div className="w-14 h-14 rounded-2xl bg-[#EEF5FF] text-[#0066FF] flex items-center justify-center">
                              {isDataCollect ? (
                                <Database className="w-7 h-7" aria-hidden="true" />
                              ) : (
                                <Wallet className="w-7 h-7" aria-hidden="true" />
                              )}
                            </div>
                            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                              <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.productsPage.screenshotAreaTitle}</span>
                            </div>
                            <p className="mt-1.5 text-xs text-slate-500 max-w-xs">
                              {product.screenshotPlaceholderLabel}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="p-6 sm:p-8">
                        <p className="text-xs font-semibold text-[#0066FF]">
                          {product.category}
                        </p>
                        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#061838]">
                          {product.name}
                        </h2>
                        <p className="mt-3 text-base text-slate-600 leading-relaxed">
                          {product.description}
                        </p>

                        <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                          <p className="text-xs font-semibold text-[#061838]">
                            {t.productsPage.externalLinkTitle}
                          </p>
                          {hasExternalUrl ? (
                            <a
                              href={resolvedExternalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] break-all"
                            >
                              <span>{resolvedExternalUrl}</span>
                              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                            </a>
                          ) : (
                            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                              {t.productsPage.linkPendingNotice}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          navigateToRequest(
                            'service',
                            t.servicesPage.items[0]?.title
                          )
                        }
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>{product.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
