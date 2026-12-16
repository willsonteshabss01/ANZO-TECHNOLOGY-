import { ArrowUpRight, LayoutDashboard, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { BRAND_INFO } from '@/src/assets/brand';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';
import { getMailtoLink, getOfficeWhatsAppLink, getTelLink } from '@/src/utils/contactLinks';

export function Footer() {
  const { t, language } = useLanguage();
  const { navigateToPublicPage, navigateToRequest, openAdminPreview } = useNavigation();
  const { siteContent } = useSiteConfig();

  const brandSlot = siteContent['brand-statement'];
  const statementText =
    brandSlot && brandSlot.published
      ? (language === 'sw' ? brandSlot.valueSw : brandSlot.valueEn).trim() || t.footer.statement
      : t.footer.statement;

  return (
    <footer className="bg-[#061838] text-slate-300 border-t border-[#1E3254]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-md p-1 shrink-0">
                <img
                  src={BRAND_INFO.logoPath}
                  alt={BRAND_INFO.name}
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 object-contain"
                />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {BRAND_INFO.name}
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {statementText}
            </p>
            <p className="text-xs font-medium text-sky-300 tracking-wide">
              {t.common.brandPositioning}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-sky-300" aria-hidden="true" />
              <span>{BRAND_INFO.location}</span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublicPage('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublicPage('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublicPage('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublicPage('products')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.products}
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublicPage('innovation')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.innovation}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublicPage('learning')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.learning}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToRequest('service')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.requestService}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublicPage('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={getMailtoLink('ANZO TECHNOLOGIES Inquiry')}
                  className="inline-flex items-center gap-2.5 min-h-[40px] hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={getTelLink()}
                  className="inline-flex items-center gap-2.5 min-h-[40px] hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={getOfficeWhatsAppLink(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 min-h-[40px] text-emerald-300 hover:text-emerald-200 font-medium transition-colors"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp ({BRAND_INFO.phoneDisplay})</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1E3254] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t.footer.copyright}</p>
          <button
            type="button"
            onClick={() => openAdminPreview('overview')}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.footer.adminLinkLabel}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
