import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/src/hooks/useLanguage';
import { getOfficeWhatsAppLink } from '@/src/utils/contactLinks';

export function FloatingWhatsAppButton() {
  const { language } = useLanguage();
  const label = language === 'sw' ? 'WhatsApp ya Ofisi' : 'WhatsApp Us';
  const ariaLabel =
    language === 'sw'
      ? 'Wasiliana na ofisi ya ANZO TECHNOLOGIES moja kwa moja kupitia WhatsApp'
      : 'Chat directly with ANZO TECHNOLOGIES office on WhatsApp';

  return (
    <a
      href={getOfficeWhatsAppLink(language)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2 min-h-[46px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="sm:hidden">WhatsApp</span>
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
