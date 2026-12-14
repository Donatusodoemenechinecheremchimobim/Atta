import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#ECEEE9]',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={containerClassName}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EEF3F0] via-[#E6EBE7] to-[#DCE4DF] text-[#14452F]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="w-10 h-10 mb-3 opacity-70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M6 20L24 10L42 20L24 30L6 20Z" />
            <path d="M12 24V34C12 36.2 17.4 38 24 38C30.6 38 36 36.2 36 34V24" />
            <path d="M42 20V31" />
          </svg>
          <p className="font-serif text-lg font-semibold text-[#171C19]">{fallbackTitle}</p>
          {fallbackSubtitle && (
            <p className="mt-1 text-xs text-[#525B55]">{fallbackSubtitle}</p>
          )}
        </div>
      )}
    </div>
  );
}
