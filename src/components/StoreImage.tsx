import { useState, useEffect } from 'react';
import { Store } from 'lucide-react';

interface StoreImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function StoreImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'eager',
}: StoreImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container-low via-surface-container to-surface-container-high text-on-surface-variant p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Store className="w-8 h-8 text-primary/70 shrink-0" aria-hidden="true" />
        <span className="text-label-sm font-label text-on-surface-variant max-w-[200px] leading-snug">
          {fallbackLabel || alt}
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
