import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  CatalogProductRecord,
  ProductReaction,
  ProductSettingRecord,
  ProductVoteRecord,
  ServiceSettingRecord,
  SiteContentRecord,
  fetchAllProductVotes,
  fetchPublicCatalogProducts,
  fetchPublicProductSettings,
  fetchPublicServiceSettings,
  fetchPublicSiteContent,
  submitProductReaction,
} from '@/src/services/firestoreService';

const REACTIONS_STORAGE_KEY = 'anzo_product_reactions_v1';

function readStoredReactions(): Record<string, ProductReaction> {
  try {
    const raw = window.localStorage.getItem(REACTIONS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: Record<string, ProductReaction> = {};
    Object.entries(parsed).forEach(([key, value]) => {
      if (value === 'like' || value === 'dislike') {
        clean[key] = value;
      }
    });
    return clean;
  } catch {
    return {};
  }
}

function writeStoredReactions(map: Record<string, ProductReaction>): void {
  try {
    window.localStorage.setItem(REACTIONS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota issues on private browsing
  }
}

interface SiteConfigContextValue {
  serviceSettings: Record<string, ServiceSettingRecord>;
  productSettings: Record<string, ProductSettingRecord>;
  catalogProducts: CatalogProductRecord[];
  productVotes: Record<string, ProductVoteRecord>;
  userReactions: Record<string, ProductReaction>;
  siteContent: Record<string, SiteContentRecord>;
  loadingConfig: boolean;
  refreshSiteConfig: () => Promise<void>;
  reactToProduct: (productId: string, target: ProductReaction) => Promise<void>;
}

const SiteConfigContext = createContext<SiteConfigContextValue | null>(null);

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const [serviceSettings, setServiceSettings] = useState<
    Record<string, ServiceSettingRecord>
  >({});
  const [productSettings, setProductSettings] = useState<
    Record<string, ProductSettingRecord>
  >({});
  const [catalogProducts, setCatalogProducts] = useState<CatalogProductRecord[]>([]);
  const [productVotes, setProductVotes] = useState<Record<string, ProductVoteRecord>>({});
  const [userReactions, setUserReactions] = useState<Record<string, ProductReaction>>(() =>
    typeof window !== 'undefined' ? readStoredReactions() : {}
  );
  const [siteContent, setSiteContent] = useState<Record<string, SiteContentRecord>>({});
  const [loadingConfig, setLoadingConfig] = useState(true);

  const refreshSiteConfig = useCallback(async () => {
    try {
      const [services, legacyProducts, catalog, votes, content] = await Promise.all([
        fetchPublicServiceSettings().catch(() => [] as ServiceSettingRecord[]),
        fetchPublicProductSettings().catch(() => [] as ProductSettingRecord[]),
        fetchPublicCatalogProducts().catch(() => [] as CatalogProductRecord[]),
        fetchAllProductVotes().catch(() => [] as ProductVoteRecord[]),
        fetchPublicSiteContent().catch(() => [] as SiteContentRecord[]),
      ]);

      const serviceMap: Record<string, ServiceSettingRecord> = {};
      services.forEach((s) => {
        serviceMap[s.serviceId] = s;
      });
      setServiceSettings(serviceMap);

      const productMap: Record<string, ProductSettingRecord> = {};
      legacyProducts.forEach((p) => {
        productMap[p.productId] = p;
      });
      setProductSettings(productMap);

      setCatalogProducts(catalog);

      const voteMap: Record<string, ProductVoteRecord> = {};
      votes.forEach((v) => {
        voteMap[v.productId] = v;
      });
      setProductVotes(voteMap);

      const contentMap: Record<string, SiteContentRecord> = {};
      content.forEach((c) => {
        contentMap[c.slotId] = c;
      });
      setSiteContent(contentMap);
    } finally {
      setLoadingConfig(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteConfig();
  }, [refreshSiteConfig]);

  const reactToProduct = useCallback(
    async (productId: string, target: ProductReaction) => {
      const prevReaction = userReactions[productId] ?? null;
      const nextReaction: ProductReaction | null = prevReaction === target ? null : target;

      const prevCounts = productVotes[productId] ?? {
        productId,
        likesCount: 0,
        dislikesCount: 0,
      };

      // Optimistic UI update
      let nextLikes = prevCounts.likesCount;
      let nextDislikes = prevCounts.dislikesCount;
      if (prevReaction === 'like') nextLikes = Math.max(0, nextLikes - 1);
      if (prevReaction === 'dislike') nextDislikes = Math.max(0, nextDislikes - 1);
      if (nextReaction === 'like') nextLikes += 1;
      if (nextReaction === 'dislike') nextDislikes += 1;

      const nextUserReactions = { ...userReactions };
      if (nextReaction) {
        nextUserReactions[productId] = nextReaction;
      } else {
        delete nextUserReactions[productId];
      }

      setUserReactions(nextUserReactions);
      writeStoredReactions(nextUserReactions);
      setProductVotes((prev) => ({
        ...prev,
        [productId]: {
          productId,
          likesCount: nextLikes,
          dislikesCount: nextDislikes,
        },
      }));

      try {
        const persisted = await submitProductReaction(productId, prevReaction, nextReaction);
        setProductVotes((prev) => ({
          ...prev,
          [productId]: persisted,
        }));
      } catch {
        // Revert optimistic update if Firestore write fails
        setUserReactions(userReactions);
        writeStoredReactions(userReactions);
        setProductVotes((prev) => ({
          ...prev,
          [productId]: prevCounts,
        }));
      }
    },
    [productVotes, userReactions]
  );

  return (
    <SiteConfigContext.Provider
      value={{
        serviceSettings,
        productSettings,
        catalogProducts,
        productVotes,
        userReactions,
        siteContent,
        loadingConfig,
        refreshSiteConfig,
        reactToProduct,
      }}
    >
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig(): SiteConfigContextValue {
  const context = useContext(SiteConfigContext);
  if (!context) {
    throw new Error('useSiteConfig must be used within a SiteConfigProvider');
  }
  return context;
}
