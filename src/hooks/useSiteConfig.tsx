import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ProductSettingRecord,
  ServiceSettingRecord,
  SiteContentRecord,
  fetchPublicProductSettings,
  fetchPublicServiceSettings,
  fetchPublicSiteContent,
} from '@/src/services/firestoreService';

interface SiteConfigContextValue {
  serviceSettings: Record<string, ServiceSettingRecord>;
  productSettings: Record<string, ProductSettingRecord>;
  siteContent: Record<string, SiteContentRecord>;
  loadingConfig: boolean;
  refreshSiteConfig: () => Promise<void>;
}

const SiteConfigContext = createContext<SiteConfigContextValue | null>(null);

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const [serviceSettings, setServiceSettings] = useState<
    Record<string, ServiceSettingRecord>
  >({});
  const [productSettings, setProductSettings] = useState<
    Record<string, ProductSettingRecord>
  >({});
  const [siteContent, setSiteContent] = useState<Record<string, SiteContentRecord>>({});
  const [loadingConfig, setLoadingConfig] = useState(true);

  const refreshSiteConfig = useCallback(async () => {
    try {
      const [services, products, content] = await Promise.all([
        fetchPublicServiceSettings(),
        fetchPublicProductSettings(),
        fetchPublicSiteContent(),
      ]);

      const serviceMap: Record<string, ServiceSettingRecord> = {};
      services.forEach((s) => {
        serviceMap[s.serviceId] = s;
      });
      setServiceSettings(serviceMap);

      const productMap: Record<string, ProductSettingRecord> = {};
      products.forEach((p) => {
        productMap[p.productId] = p;
      });
      setProductSettings(productMap);

      const contentMap: Record<string, SiteContentRecord> = {};
      content.forEach((c) => {
        contentMap[c.slotId] = c;
      });
      setSiteContent(contentMap);
    } catch {
      // Fall back gracefully to static defaults if Firestore config is not yet seeded
    } finally {
      setLoadingConfig(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteConfig();
  }, [refreshSiteConfig]);

  return (
    <SiteConfigContext.Provider
      value={{
        serviceSettings,
        productSettings,
        siteContent,
        loadingConfig,
        refreshSiteConfig,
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
