import { useState } from 'react';
import { getLogoSources, getAvatarGradient } from '../lib/companyLogos';

interface CompanyLogoProps {
  /** Normalised company name (lowercase) used for logo lookup */
  company?: string;
  /** Display name shown as fallback initial */
  displayName?: string;
  /** Visual size of the logo container */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  xs: { container: 'w-6 h-6 rounded-md',   img: 'w-4 h-4',   text: 'text-[10px]' },
  sm: { container: 'w-8 h-8 rounded-lg',   img: 'w-5 h-5',   text: 'text-xs'     },
  md: { container: 'w-10 h-10 rounded-xl', img: 'w-7 h-7',   text: 'text-sm'     },
  lg: { container: 'w-14 h-14 rounded-xl', img: 'w-10 h-10', text: 'text-xl'     },
  xl: { container: 'w-20 h-20 rounded-2xl',img: 'w-14 h-14', text: 'text-3xl'    },
};

/**
 * Displays a company logo with cascading fallbacks:
 *  1. Clearbit high-quality logo
 *  2. Google Favicon API (highly reliable)
 *  3. Gradient initial avatar (always works)
 */
export function CompanyLogo({
  company,
  displayName,
  size = 'md',
  className = '',
}: CompanyLogoProps) {
  const sources = getLogoSources(company);
  const gradient = getAvatarGradient(company);
  const { container, img, text } = SIZE_MAP[size];
  const initial = displayName?.trim()?.[0]?.toUpperCase() ?? company?.trim()?.[0]?.toUpperCase() ?? '?';

  // Track which source index we're trying (starts at 0)
  const [srcIndex, setSrcIndex] = useState(0);

  const currentSrc = sources[srcIndex];
  const showLogo = !!currentSrc;

  const handleError = () => {
    const next = srcIndex + 1;
    if (next < sources.length) {
      setSrcIndex(next); // try next source
    } else {
      setSrcIndex(sources.length); // signal: all sources exhausted
    }
  };

  return (
    <div
      className={`${container} ${className} flex items-center justify-center shrink-0 overflow-hidden transition-all duration-200
        ${showLogo ? 'bg-white p-0.5 border border-white/10' : `bg-gradient-to-br ${gradient}`}
      `}
    >
      {showLogo ? (
        <img
          src={currentSrc}
          alt={`${displayName || company} logo`}
          className={`${img} object-contain`}
          onError={handleError}
          loading="lazy"
        />
      ) : (
        <span className={`${text} font-bold text-white leading-none select-none`}>
          {initial}
        </span>
      )}
    </div>
  );
}
