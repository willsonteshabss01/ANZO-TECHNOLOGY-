import React, { createContext, useContext, useState } from 'react';
import { AdminSectionId, PublicPageId, RequestType } from '@/src/translations';

export type AppMode = 'public' | 'admin';

export interface RequestPrefill {
  type: RequestType;
  category?: string;
}

interface NavigationContextValue {
  appMode: AppMode;
  currentPage: PublicPageId;
  adminSection: AdminSectionId;
  requestPrefill: RequestPrefill;
  navigateToPublicPage: (page: PublicPageId) => void;
  navigateToRequest: (type: RequestType, category?: string) => void;
  openAdminPreview: (section?: AdminSectionId) => void;
  setAdminSection: (section: AdminSectionId) => void;
  exitAdminPreview: () => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [appMode, setAppMode] = useState<AppMode>('public');
  const [currentPage, setCurrentPage] = useState<PublicPageId>('home');
  const [adminSection, setAdminSection] = useState<AdminSectionId>('overview');
  const [requestPrefill, setRequestPrefill] = useState<RequestPrefill>({ type: 'service' });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToPublicPage = (page: PublicPageId) => {
    setAppMode('public');
    setCurrentPage(page);
    scrollToTop();
  };

  const navigateToRequest = (type: RequestType, category?: string) => {
    setRequestPrefill({ type, category });
    setAppMode('public');
    setCurrentPage('request');
    scrollToTop();
  };

  const openAdminPreview = (section: AdminSectionId = 'overview') => {
    setAdminSection(section);
    setAppMode('admin');
    scrollToTop();
  };

  const exitAdminPreview = () => {
    setAppMode('public');
    setCurrentPage('home');
    scrollToTop();
  };

  return (
    <NavigationContext.Provider
      value={{
        appMode,
        currentPage,
        adminSection,
        requestPrefill,
        navigateToPublicPage,
        navigateToRequest,
        openAdminPreview,
        setAdminSection,
        exitAdminPreview,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation(): NavigationContextValue {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
