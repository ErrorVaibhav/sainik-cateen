import { Maximize2 } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import { StoreImage } from './StoreImage';
import { ScrollReveal } from './ScrollReveal';

interface InteriorGalleryProps {
  onSelectPhoto: (index: number) => void;
}

export function InteriorGallery({ onSelectPhoto }: InteriorGalleryProps) {
  const photos = STORE_CONFIG.interiorGallery;

  return (
    <section
      id="inside-the-store"
      className="scroll-mt-20 py-20 sm:py-24 bg-[#FAF8F4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-8 bg-[#D96B27]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B5E3A]">
                Inside the Store
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141914] leading-tight">
              A Clean, Easy-to-Browse Neighborhood Store
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-2 max-w-md md:text-right">
            <p className="text-sm sm:text-[15px] text-[#4A4F47]">
              Tap any photo to view our aisles, stocked shelves, and entrance up close.
            </p>
            <a
              href="#gallery"
              className="text-sm font-bold text-[#D96B27] hover:text-[#BE581A] underline underline-offset-4 transition-colors"
            >
              View all photos &amp; Google Maps gallery →
            </a>
          </div>
        </ScrollReveal>

        {/* Asymmetric 3-Photo Bento Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {photos.map((photo, index) => {
            const isHeroSlot = index === 0;
            return (
              <ScrollReveal
                key={photo.id}
                delayMs={index * 80}
                className={isHeroSlot ? 'md:col-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(index)}
                  aria-label={`View larger photo: ${photo.caption}`}
                  className={`group relative block w-full overflow-hidden rounded-2xl border border-[#E4DFD4] bg-[#141914] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4] ${
                    isHeroSlot ? 'aspect-[16/9] md:aspect-[21/9]' : 'aspect-[16/9]'
                  }`}
                >
                  <StoreImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Warm charcoal bottom scrim for legibility */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#111510]/90 via-[#141914]/22 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Expand icon */}
                  <span
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#141914]/65 backdrop-blur-xs border border-white/25 text-white flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:bg-[#D96B27] group-hover:border-[#D96B27] transition-colors"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>

                  {/* Caption */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#E5B54D]">
                      {photo.slotLabel}
                    </span>
                    <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#FAF8F4] leading-snug">
                      {photo.caption}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#E0DDD3] max-w-2xl leading-relaxed">
                      {photo.description}
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
