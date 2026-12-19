import { ArrowRight, Database, ExternalLink, Globe, Wallet } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CorporateReveal, StaggerGrid, StaggerItem } from '@/src/components/MotionPrimitives';
import { ProductReactionBar } from '@/src/components/ProductReactionBar';
import { SectionHeader } from '@/src/components/SectionHeader';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';
import { UnifiedProductItem, mergeCatalogProducts } from '@/src/utils/productCatalog';

export function ProductsPage() {
  const { t, language } = useLanguage();
  const { navigateToRequest } = useNavigation();
  const { catalogProducts, productSettings } = useSiteConfig();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeGroup, setActiveGroup] = useState<'all' | 'anzo_product' | 'created_by_anzo'>('all');

  const allProducts = useMemo(
    () => mergeCatalogProducts(t, language, catalogProducts, productSettings, false),
    [t, language, catalogProducts, productSettings]
  );

  const anzoProducts = useMemo(
    () => allProducts.filter((p) => p.group === 'anzo_product'),
    [allProducts]
  );
  const createdByAnzo = useMemo(
    () => allProducts.filter((p) => p.group === 'created_by_anzo'),
    [allProducts]
  );

  const renderProductCard = (product: UnifiedProductItem) => {
    const isDataCollect = product.id === 'anzo-data-collect';
    const isMoney = product.id === 'anzo-money';
    const showLogo = Boolean(product.logoUrl) && !failedImages[product.id];
    const hasExternalUrl = Boolean(product.externalUrl);
    const groupLabel =
      product.group === 'created_by_anzo'
        ? t.productsPage.createdByAnzoBadge
        : t.productsPage.anzoProductBadge;

    return (
      <StaggerItem key={product.id} className="flex">
        <article className="w-full rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200">
          <div>
            <div className="h-48 sm:h-52 bg-slate-50 border-b border-slate-200 flex items-center justify-center p-6 overflow-hidden">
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
                <div className="flex flex-col items-center justify-center gap-3 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#EEF5FF] text-[#0066FF] flex items-center justify-center border border-[#0066FF]/15">
                    {isDataCollect ? (
                      <Database className="w-8 h-8" aria-hidden="true" />
                    ) : isMoney ? (
                      <Wallet className="w-8 h-8" aria-hidden="true" />
                    ) : (
                      <Globe className="w-8 h-8" aria-hidden="true" />
                    )}
                  </div>
                  <p className="font-display text-sm font-bold text-[#061838] px-4">
                    {product.name}
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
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
                <span className="font-semibold text-slate-500">{product.category}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#061838] break-words">
                {product.name}
              </h3>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {hasExternalUrl && (
                <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                  <p className="text-xs font-semibold text-[#061838]">
                    {t.productsPage.externalLinkTitle}
                  </p>
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] break-all"
                  >
                    <span>{product.externalUrl}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 space-y-4">
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <ProductReactionBar productId={product.id} />
              {hasExternalUrl && (
                <a
                  href={product.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#061838] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <span>{t.productsPage.visitPlatformCta}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                navigateToRequest('service', t.servicesPage.items[0]?.title)
              }
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors text-center leading-snug cursor-pointer"
            >
              <span>{product.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </article>
      </StaggerItem>
    );
  };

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

            <div className="mt-7 flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: `${t.productsPage.filterAll} (${allProducts.length})` },
                  {
                    id: 'anzo_product',
                    label: `${t.productsPage.anzoProductsTitle} (${anzoProducts.length})`,
                  },
                  {
                    id: 'created_by_anzo',
                    label: `${t.productsPage.createdByAnzoTitle} (${createdByAnzo.length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveGroup(tab.id)}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                    activeGroup === tab.id
                      ? 'bg-[#0066FF] border-[#0066FF] text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </CorporateReveal>
        </div>
      </section>

      {(activeGroup === 'all' || activeGroup === 'anzo_product') && (
        <section className="bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
            <CorporateReveal>
              <SectionHeader
                eyebrow={t.productsPage.anzoProductBadge}
                title={t.productsPage.anzoProductsTitle}
                subtitle={t.productsPage.anzoProductsSubtitle}
              />
            </CorporateReveal>
            <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {anzoProducts.map(renderProductCard)}
            </StaggerGrid>
          </div>
        </section>
      )}

      {(activeGroup === 'all' || activeGroup === 'created_by_anzo') && (
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
            <CorporateReveal>
              <SectionHeader
                eyebrow={t.productsPage.createdByAnzoBadge}
                title={t.productsPage.createdByAnzoTitle}
                subtitle={t.productsPage.createdByAnzoSubtitle}
              />
            </CorporateReveal>

            {createdByAnzo.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] p-8 sm:p-12 text-center max-w-2xl mx-auto">
                <div className="mx-auto w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-400 flex items-center justify-center">
                  <Globe className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t.productsPage.createdByAnzoEmpty}
                </p>
              </div>
            ) : (
              <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {createdByAnzo.map(renderProductCard)}
              </StaggerGrid>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
