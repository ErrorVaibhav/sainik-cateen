import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { STORE_PHOTOS, type PhotoFilter } from '../data/storeData';
import { StoreImage } from './StoreImage';
import { SpotlightCard } from './SpotlightCard';
import { ScrollReveal } from './ScrollReveal';

interface GallerySectionProps {
  onSelectPhoto: (index: number) => void;
}

const FILTER_OPTIONS: { id: PhotoFilter; label: string }[] = [
  { id: 'all', label: 'All Views' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Inside Store' },
];

export function GallerySection({ onSelectPhoto }: GallerySectionProps) {
  const [filter, setFilter] = useState<PhotoFilter>('all');

  const visiblePhotos = STORE_PHOTOS.map((photo, originalIndex) => ({
    photo,
    originalIndex,
  })).filter(({ photo }) => filter === 'all' || photo.area === filter);

  return (
    <section id="photos" className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-20">
      <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8 sm:mb-10">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold tracking-wider text-secondary">Inside Sainik Canteen</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white text-balance">
            Take a look around the store
          </h2>
        </div>

        {/* Interactive segmented filter control */}
        <div
          role="group"
          aria-label="Filter store photos"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/12 w-fit"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setFilter(option.id)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar ${
                  isActive
                    ? 'bg-white text-[#090d0b] shadow-sm font-semibold'
                    : 'text-on-surface-variant hover:text-white'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Modern Bento Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {visiblePhotos.map(({ photo, originalIndex }, idx) => {
          const isWide = filter === 'all' && (idx === 0 || idx === 5);
          return (
            <ScrollReveal
              key={photo.id}
              delayMs={(idx % 3) * 80}
              className={isWide ? 'lg:col-span-2' : ''}
            >
              <SpotlightCard className="rounded-2xl bg-[#101613]/75 backdrop-blur-sm border border-white/10 shadow-[0_14px_36px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1">
                <button
                  type="button"
                  onClick={() => onSelectPhoto(originalIndex)}
                  aria-label={`View fullscreen: ${photo.caption}`}
                  className="group relative block w-full h-60 sm:h-68 lg:h-72 overflow-hidden rounded-2xl text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-kesar"
                >
                  <StoreImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent transition-opacity duration-200"
                  />
                  <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-4 inset-x-4 flex flex-col gap-0.5">
                    <span className="text-[11px] font-medium text-[#ffb36b]">{photo.tag}</span>
                    <span className="font-display font-semibold text-base text-white leading-snug">
                      {photo.caption}
                    </span>
                  </div>
                </button>
              </SpotlightCard>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
