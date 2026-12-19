import { useState } from 'react';
import { BRAND_INFO } from '@/src/assets/brand';

interface BrandLogoProps {
  variant?: 'compact' | 'showcase';
  className?: string;
}

export function BrandLogo({ variant = 'compact', className = '' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (variant === 'showcase') {
    return (
      <div className={`flex items-center justify-center bg-white ${className}`}>
        {!imgError ? (
          <img
            src={BRAND_INFO.logoPath}
            alt={BRAND_INFO.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full max-w-[340px] h-auto object-contain select-none"
          />
        ) : (
          <div className="py-12 px-8 text-center border border-slate-200 rounded-xl">
            <p className="font-display text-2xl font-bold tracking-tight text-[#061838]">
              {BRAND_INFO.name}
            </p>
            <p className="mt-1 text-sm text-[#0066FF] font-medium">{BRAND_INFO.location}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 sm:gap-2.5 min-w-0 ${className}`}>
      {!imgError ? (
        <img
          src={BRAND_INFO.logoPath}
          alt={BRAND_INFO.name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-7 w-7 sm:h-9 sm:w-9 object-contain shrink-0 rounded-sm bg-white"
        />
      ) : null}
      <span className="font-display text-[13px] min-[390px]:text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#061838] leading-tight">
        {BRAND_INFO.name}
      </span>
    </span>
  );
}
