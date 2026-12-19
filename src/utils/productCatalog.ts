import {
  CatalogProductRecord,
  ProductGroup,
  ProductSettingRecord,
} from '@/src/services/firestoreService';
import { Language, TranslationSchema } from '@/src/translations';

export interface UnifiedProductItem {
  id: string;
  name: string;
  group: ProductGroup;
  category: string;
  description: string;
  descriptionEn: string;
  descriptionSw: string;
  externalUrl: string;
  logoUrl: string;
  published: boolean;
  sortOrder: number;
  isBuiltIn: boolean;
  isSavedInFirestore: boolean;
  ctaLabel: string;
}

const BUILTIN_IDS = new Set(['anzo-data-collect', 'anzo-money']);

export function mergeCatalogProducts(
  t: TranslationSchema,
  language: Language,
  catalogProducts: CatalogProductRecord[],
  legacySettings: Record<string, ProductSettingRecord>,
  includeUnpublished = false
): UnifiedProductItem[] {
  const byId = new Map<string, CatalogProductRecord>();
  catalogProducts.forEach((row) => {
    byId.set(row.productId, row);
  });

  const result: UnifiedProductItem[] = [];
  const usedIds = new Set<string>();

  t.productsPage.items.forEach((item, index) => {
    const remote = byId.get(item.id);
    const legacy = legacySettings[item.id];
    const published = remote ? remote.published : true;

    if (!includeUnpublished && !published) {
      usedIds.add(item.id);
      return;
    }

    const descriptionEn = remote?.descriptionEn?.trim() || item.description;
    const descriptionSw = remote?.descriptionSw?.trim() || item.description;
    const description = language === 'sw' ? descriptionSw : descriptionEn;

    result.push({
      id: item.id,
      name: remote?.name?.trim() || item.name,
      group: remote?.group ?? 'anzo_product',
      category: remote?.category?.trim() || item.category,
      description,
      descriptionEn,
      descriptionSw,
      externalUrl: remote?.externalUrl?.trim() || legacy?.externalUrl?.trim() || item.externalUrl,
      logoUrl: remote?.logoUrl?.trim() || legacy?.screenshotUrl?.trim() || '',
      published,
      sortOrder: remote?.sortOrder ?? index,
      isBuiltIn: true,
      isSavedInFirestore: Boolean(remote),
      ctaLabel: item.ctaLabel,
    });
    usedIds.add(item.id);
  });

  catalogProducts.forEach((remote) => {
    if (usedIds.has(remote.productId)) return;
    if (!includeUnpublished && !remote.published) return;

    const descriptionEn = remote.descriptionEn.trim();
    const descriptionSw = remote.descriptionSw.trim();

    result.push({
      id: remote.productId,
      name: remote.name,
      group: remote.group,
      category: remote.category,
      description: language === 'sw' ? descriptionSw || descriptionEn : descriptionEn || descriptionSw,
      descriptionEn,
      descriptionSw,
      externalUrl: remote.externalUrl.trim(),
      logoUrl: remote.logoUrl.trim(),
      published: remote.published,
      sortOrder: remote.sortOrder,
      isBuiltIn: BUILTIN_IDS.has(remote.productId),
      isSavedInFirestore: true,
      ctaLabel:
        remote.group === 'created_by_anzo'
          ? t.productsPage.requestSimilarCta
          : t.productsPage.inquireProductCta,
    });
  });

  return result.sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
}
