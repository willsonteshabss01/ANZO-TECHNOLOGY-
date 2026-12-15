import { Globe } from 'lucide-react';
import { useLanguage } from '@/src/hooks/useLanguage';
import { Language } from '@/src/translations';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  const handleSelect = (lang: Language) => {
    if (lang !== language) {
      setLanguage(lang);
    }
  };

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 shrink-0"
    >
      {!compact && (
        <span className="pl-2 pr-1 text-slate-500 hidden sm:inline-flex items-center" aria-hidden="true">
          <Globe className="w-3.5 h-3.5" />
        </span>
      )}
      <button
        type="button"
        onClick={() => handleSelect('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0066FF] ${
          language === 'en'
            ? 'bg-white text-[#061838] shadow-xs'
            : 'text-slate-600 hover:text-[#061838]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => handleSelect('sw')}
        aria-pressed={language === 'sw'}
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0066FF] ${
          language === 'sw'
            ? 'bg-white text-[#061838] shadow-xs'
            : 'text-slate-600 hover:text-[#061838]'
        }`}
      >
        SW
      </button>
    </div>
  );
}
