import { ArrowRight, Database, ExternalLink, Globe, Wallet } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { ProductReactionBar } from '@/src/components/ProductReactionBar';
import { SectionHeader } from '@/src/components/SectionHeader';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';
import { mergeCatalogProducts } from '@/src/utils/productCatalog';

export function HomeProductsSection() {
  const { t, language } = useLanguage();
  const { navigateToPublicPage } = useNavigation();
  const { catalogProducts, productSettings } = useSiteConfig();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const mergedProducts = useMemo(
    () => mergeCatalogProducts(t, language, catalogProducts, productSettings, false),
    [t, language, catalogProducts, productSettings]
  );

  // Highlight up to 4 items on the homepage (flagship ANZO products first, then latest Created by ANZO)
  const previewProducts = useMemo(() => {
    const anzo = mergedProducts.filter((p) => p.group === 'anzo_product');
    const created = mergedProducts.filter((p) => p.group === 'created_by_anzo');
    return [...anzo.slice(0, 2), ...created.slice(0, 2)];
  }, [mergedProducts]);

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
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </CorporateReveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {previewProducts.map((product) => {
            const isDataCollect = product.id === 'anzo-data-collect';
            const isMoney = product.id === 'anzo-money';
            const showLogo = Boolean(product.logoUrl) && !failedImages[product.id];
            const groupLabel =
              product.group === 'created_by_anzo'
                ? t.productsPage.createdByAnzoBadge
                : t.productsPage.anzoProductBadge;

            return (
              <StaggerItem key={product.id} className="flex">
                <article className="w-full rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="h-44 sm:h-48 bg-slate-50 border-b border-slate-200 flex items-center justify-center p-6 overflow-hidden">
                    {showLogo ? (
                      <img
                        src={product.logoUrl}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="max-h-full max-w-full object-contain rounded-lg"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-[#EEF5FF] text-[#0066FF] flex items-center justify-center border border-[#0066FF]/15">
                        {isDataCollect ? (
                          <Database className="w-8 h-8" aria-hidden="true" />
                        ) : isMoney ? (
                          <Wallet className="w-8 h-8" aria-hidden="true" />
                        ) : (
                          <Globe className="w-8 h-8" aria-hidden="true" />
                        )}
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`font-semibold px-2.5 py-0.5 rounded-full ${
                            product.group === 'created_by_anzo'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-[#EEF5FF] text-[#0066FF] border border-[#0066FF]/20'
                          }`}
                        >
                          {groupLabel}
                        </span>
                        <span className="font-medium text-slate-500">{product.category}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#061838] break-words">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-base text-slate-600 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <ProductReactionBar productId={product.id} compact />
                        {product.externalUrl && (
                          <a
                            href={product.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-[#061838] hover:border-[#0066FF] hover:text-[#0066FF] transition-colors"
                          >
                            <span>{t.productsPage.visitPlatformCta}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <div className="flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => navigateToPublicPage('products')}
                          className="inline-flex items-center gap-1.5 min-h-[36px] text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
                        >
                          <span>{t.common.learnMore}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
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
