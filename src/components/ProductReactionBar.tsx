import { ThumbsDown, ThumbsUp } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';
import { ProductReaction } from '@/src/services/firestoreService';

interface ProductReactionBarProps {
  productId: string;
  compact?: boolean;
}

export function ProductReactionBar({ productId, compact = false }: ProductReactionBarProps) {
  const { language } = useLanguage();
  const { productVotes, userReactions, reactToProduct } = useSiteConfig();
  const [submitting, setSubmitting] = useState(false);

  const counts = productVotes[productId] ?? { likesCount: 0, dislikesCount: 0 };
  const activeReaction: ProductReaction | null = userReactions[productId] ?? null;

  const handleReact = async (target: ProductReaction) => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await reactToProduct(productId, target);
    } finally {
      setSubmitting(false);
    }
  };

  const buttonPadding = compact ? 'px-2.5 py-1.5 min-h-[38px] text-xs' : 'px-3.5 py-2 min-h-[42px] text-sm';

  return (
    <div
      className="inline-flex items-center gap-2"
      role="group"
      aria-label={language === 'sw' ? 'Maoni ya bidhaa' : 'Product feedback'}
    >
      <button
        type="button"
        disabled={submitting}
        onClick={() => void handleReact('like')}
        aria-pressed={activeReaction === 'like'}
        aria-label={
          language === 'sw'
            ? `Penda (${counts.likesCount})`
            : `Like (${counts.likesCount})`
        }
        className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold transition-colors cursor-pointer disabled:opacity-60 ${buttonPadding} ${
          activeReaction === 'like'
            ? 'border-[#0066FF] bg-[#EEF5FF] text-[#0066FF]'
            : 'border-slate-200 bg-white text-slate-700 hover:border-[#0066FF]/40 hover:text-[#0066FF]'
        }`}
      >
        <ThumbsUp
          className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} shrink-0 ${
            activeReaction === 'like' ? 'fill-[#0066FF]/20' : ''
          }`}
          aria-hidden="true"
        />
        <span className="hidden min-[380px]:inline">
          {language === 'sw' ? 'Like' : 'Like'}
        </span>
        <span className="font-mono tabular-nums">{counts.likesCount}</span>
      </button>

      <button
        type="button"
        disabled={submitting}
        onClick={() => void handleReact('dislike')}
        aria-pressed={activeReaction === 'dislike'}
        aria-label={
          language === 'sw'
            ? `Usipende (${counts.dislikesCount})`
            : `Dislike (${counts.dislikesCount})`
        }
        className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold transition-colors cursor-pointer disabled:opacity-60 ${buttonPadding} ${
          activeReaction === 'dislike'
            ? 'border-red-500 bg-red-50 text-red-700'
            : 'border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:text-red-700'
        }`}
      >
        <ThumbsDown
          className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} shrink-0 ${
            activeReaction === 'dislike' ? 'fill-red-500/20' : ''
          }`}
          aria-hidden="true"
        />
        <span className="hidden min-[380px]:inline">
          {language === 'sw' ? 'Dislike' : 'Dislike'}
        </span>
        <span className="font-mono tabular-nums">{counts.dislikesCount}</span>
      </button>
    </div>
  );
}
