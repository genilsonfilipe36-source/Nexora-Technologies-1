import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  loading?: 'lazy' | 'eager';
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#071426] via-[#0C1F3A] to-[#122A4D] p-6 text-center text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="nexora-grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00C2FF]/30 bg-[#1769FF]/15 text-[#00C2FF]">
            <Layers className="h-5 w-5" />
          </div>
          {fallbackTitle && (
            <p className="font-display text-base font-semibold tracking-tight text-white">
              {fallbackTitle}
            </p>
          )}
          {fallbackSubtitle && (
            <p className="max-w-xs text-xs text-slate-300">{fallbackSubtitle}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
