import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function MediaImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'ONE-100 Salon',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAE5DC] text-[#080808] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="font-display text-xs uppercase tracking-widest opacity-70">
          {fallbackTitle}
        </span>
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
}
