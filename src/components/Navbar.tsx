import { Mail, Menu, MessageCircle, Phone, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { PublicPageId } from '@/src/translations';
import { getMailtoLink, getOfficeWhatsAppLink, getTelLink } from '@/src/utils/contactLinks';
import { BrandLogo } from './BrandLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { CORPORATE_EASE } from './MotionPrimitives';

export function Navbar() {
  const { t, language } = useLanguage();
  const { user, userProfile } = useAuth();
  const { currentPage, navigateToPublicPage, navigateToRequest } = useNavigation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: PublicPageId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'products', label: t.nav.products },
    { id: 'innovation', label: t.nav.innovation },
    { id: 'learning', label: t.nav.learning },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (page: PublicPageId) => {
    setMobileOpen(false);
    navigateToPublicPage(page);
  };

  const handleRequestClick = () => {
    setMobileOpen(false);
    navigateToRequest('service');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-4 lg:gap-6">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-left cursor-pointer rounded-md shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
        >
          <BrandLogo variant="compact" />
        </button>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF] ${
                  isActive
                    ? 'text-[#0066FF]'
                    : 'text-slate-600 hover:text-[#061838]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="anzo-active-nav-underline"
                    transition={{ duration: 0.25, ease: CORPORATE_EASE }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#0066FF] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => handleNavClick('account')}
            aria-current={currentPage === 'account' ? 'page' : undefined}
            className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'account'
                ? 'border-[#0066FF] bg-[#EEF5FF] text-[#0066FF]'
                : 'border-slate-200 bg-white text-[#061838] hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <User className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="max-w-[90px] truncate">
              {user
                ? (userProfile?.fullName || user.displayName || t.nav.account).split(' ')[0]
                : t.nav.account}
            </span>
          </button>

          <button
            type="button"
            onClick={handleRequestClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-xs sm:text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
          >
            {t.nav.requestService}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#061838] hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: CORPORATE_EASE }}
            className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="px-4 sm:px-6 py-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {navItems.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#EEF5FF] text-[#0066FF]'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-[#061838]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleNavClick('account')}
                  className="w-full min-h-[44px] py-2.5 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#061838] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4" aria-hidden="true" />
                  <span>{t.nav.account}</span>
                </button>
                <button
                  type="button"
                  onClick={handleRequestClick}
                  className="w-full min-h-[44px] py-2.5 px-4 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors cursor-pointer"
                >
                  {t.nav.requestService}
                </button>
              </div>

              <div className="pt-3 border-t border-slate-200 grid grid-cols-3 gap-2">
                <a
                  href={getOfficeWhatsAppLink(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-2 py-2 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={getTelLink()}
                  className="min-h-[44px] px-2 py-2 rounded-lg border border-slate-200 bg-slate-50 text-[#061838] hover:bg-slate-100 inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#0066FF]" aria-hidden="true" />
                  <span>{language === 'sw' ? 'Piga Simu' : 'Call'}</span>
                </a>
                <a
                  href={getMailtoLink('ANZO TECHNOLOGIES Inquiry')}
                  className="min-h-[44px] px-2 py-2 rounded-lg border border-slate-200 bg-slate-50 text-[#061838] hover:bg-slate-100 inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#0066FF]" aria-hidden="true" />
                  <span>{language === 'sw' ? 'Barua Pepe' : 'Email'}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
