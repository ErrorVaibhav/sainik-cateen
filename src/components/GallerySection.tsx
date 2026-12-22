import { useState } from 'react';
import { Maximize2, ArrowUpRight } from 'lucide-react';
import { STORE_INFO, STORE_PHOTOS, type PhotoFilter } from '../data/storeData';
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

        <div className="flex flex-wrap items-center gap-3">
          {/* Interactive segmented filter control */}
          <div
            role="group"
            aria-label="Filter store photos"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15 w-fit"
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
                      ? 'bg-white text-[#050b08] shadow-sm font-semibold'
                      : 'text-on-surface-variant hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <a
            href={STORE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-white/90 hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0"
          >
            <span>More on Google Maps</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </ScrollReveal>

      {/* Balanced Panoramic 2-Column Gallery Grid (matches native 4096x1844 aspect ratio with zero orphans) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        {visiblePhotos.map(({ photo, originalIndex }, idx) => {
          const isFeaturedLead = idx === 0 && visiblePhotos.length % 2 === 1;
          return (
            <ScrollReveal
              key={photo.id}
              delayMs={(idx % 2) * 80}
              className={isFeaturedLead ? 'sm:col-span-2' : undefined}
            >
              <SpotlightCard className="rounded-2xl bg-[#09120e] border border-white/12 shadow-[0_14px_36px_rgba(0,0,0,0.38)] transition-transform duration-200 hover:-translate-y-1">
                <button
                  type="button"
                  onClick={() => onSelectPhoto(originalIndex)}
                  aria-label={`View fullscreen: ${photo.caption}`}
                  className={`group relative block w-full overflow-hidden rounded-2xl text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-kesar ${
                    isFeaturedLead ? 'aspect-[16/9] sm:aspect-[21/9]' : 'aspect-[16/9]'
                  }`}
                >
                  <StoreImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/78 via-black/26 to-transparent pointer-events-none"
                  />
                  <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-3.5 inset-x-4 flex flex-col gap-0.5">
                    <span className="text-[11px] font-medium text-[#ffb36b]">{photo.tag}</span>
                    <span className="font-display font-semibold text-base sm:text-lg text-white leading-snug">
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
