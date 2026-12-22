import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { STORE_PHOTOS } from '../data/storeData';
import { StoreImage } from './StoreImage';

interface PhotoLightboxProps {
  isOpen: boolean;
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function PhotoLightbox({
  isOpen,
  currentIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const total = STORE_PHOTOS.length;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, total, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const activePhoto = STORE_PHOTOS[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Store photo viewer"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 text-white">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs tabular-nums px-3 py-1 rounded-full bg-white/15 shrink-0">
              {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <p className="font-display font-semibold text-sm sm:text-base truncate">
              {activePhoto.caption}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Main Image Area */}
        <div className="relative rounded-2xl overflow-hidden bg-black/50 border border-white/10">
          <StoreImage
            src={activePhoto.src}
            alt={activePhoto.alt}
            fallbackLabel={activePhoto.caption}
            className="w-full max-h-[70vh] object-contain mx-auto"
          />

          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex - 1 + total) % total)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-on-surface flex items-center justify-center hover:bg-white hover:scale-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex + 1) % total)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-on-surface flex items-center justify-center hover:bg-white hover:scale-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Thumbnail Strip */}
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 max-w-2xl mx-auto w-full">
          {STORE_PHOTOS.map((photo, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onChangeIndex(index)}
                aria-label={`Select ${photo.thumbAlt}`}
                className={`rounded-lg overflow-hidden transition-all ${
                  isActive
                    ? 'ring-2 ring-white opacity-100 scale-[1.03]'
                    : 'opacity-50 hover:opacity-85'
                }`}
              >
                <StoreImage
                  src={photo.src}
                  alt={photo.thumbAlt}
                  className="w-full aspect-[16/9] object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
