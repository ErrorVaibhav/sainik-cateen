import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink, Flag } from 'lucide-react';
import type { GalleryPhoto } from '../data/storeConfig';
import { StoreImage } from './StoreImage';

interface PhotoLightboxProps {
  photos: readonly GalleryPhoto[];
  isOpen: boolean;
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function PhotoLightbox({
  photos,
  isOpen,
  currentIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const total = photos.length;

  useEffect(() => {
    if (!isOpen || total === 0) return;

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

  if (!isOpen || total === 0) return null;

  const safeIndex = ((currentIndex % total) + total) % total;
  const activePhoto = photos[safeIndex];
  const isGooglePhoto = activePhoto.source === 'google_maps';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111510]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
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
        <div className="flex items-center justify-between gap-4 text-[#FAF8F4]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs tabular-nums px-3 py-1 rounded-full bg-white/15 shrink-0">
              {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <p className="font-bold text-sm sm:text-base truncate">
              {activePhoto.caption}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Main Image Area */}
        <div className="relative rounded-2xl overflow-hidden bg-black/45 border border-white/15">
          <StoreImage
            src={activePhoto.src}
            alt={activePhoto.alt}
            fallbackLabel={activePhoto.caption}
            className="w-full max-h-[68vh] object-contain mx-auto"
          />

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((safeIndex - 1 + total) % total)}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF8F4]/95 text-[#141914] flex items-center justify-center hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((safeIndex + 1) % total)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF8F4]/95 text-[#141914] flex items-center justify-center hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Mandatory Google Maps Photo Attributions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#E0DDD3] px-1">
          <div className="min-w-0">
            {isGooglePhoto && activePhoto.authorAttributions && activePhoto.authorAttributions.length > 0 ? (
              <p className="leading-relaxed">
                Photo by{' '}
                {activePhoto.authorAttributions.map((attr, idx) => (
                  <span key={`${attr.displayName}-${idx}`}>
                    {idx > 0 && ', '}
                    {attr.uri ? (
                      <a
                        href={attr.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#E5B54D] hover:underline font-semibold"
                      >
                        {attr.displayName}
                      </a>
                    ) : (
                      <span className="font-semibold text-white">{attr.displayName}</span>
                    )}
                  </span>
                ))}{' '}
                <span className="text-[#A9AFA4]">· Google Maps</span>
              </p>
            ) : (
              <p className="leading-relaxed">{activePhoto.description}</p>
            )}
          </div>

          {isGooglePhoto && (
            <div className="flex items-center gap-4 shrink-0 text-xs">
              {activePhoto.googleMapsURI && (
                <a
                  href={activePhoto.googleMapsURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#8AD1A6] hover:text-white font-semibold transition-colors"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {activePhoto.flagContentURI && (
                <a
                  href={activePhoto.flagContentURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#A9AFA4] hover:text-white transition-colors"
                >
                  <Flag className="w-3 h-3" aria-hidden="true" />
                  <span>Report</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Scrollable Thumbnail Strip (handles any number of local + Google Maps photos) */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1 mx-auto max-w-full px-1">
          {photos.map((photo, index) => {
            const isActive = index === safeIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onChangeIndex(index)}
                aria-label={`Select ${photo.caption}`}
                className={`relative shrink-0 w-20 sm:w-24 rounded-lg overflow-hidden transition-all cursor-pointer ${
                  isActive
                    ? 'ring-2 ring-[#E5B54D] opacity-100'
                    : 'opacity-50 hover:opacity-90'
                }`}
              >
                <StoreImage
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full aspect-[16/10] object-cover"
                />
                {photo.source === 'google_maps' && (
                  <span
                    className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-[#8AD1A6] ring-1 ring-black/60"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
