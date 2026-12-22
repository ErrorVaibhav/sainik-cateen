import { useState, useRef, type TouchEvent, type KeyboardEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowDown,
  Phone,
  Maximize2,
  MapPin,
} from 'lucide-react';
import { STORE_INFO, STORE_PHOTOS } from '../data/storeData';
import { StoreImage } from './StoreImage';
import { SpotlightCard } from './SpotlightCard';
import { ScrollReveal } from './ScrollReveal';

interface HeroSectionProps {
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onOpenLightbox: (index: number) => void;
}

export function HeroSection({
  currentIndex,
  onChangeIndex,
  onOpenLightbox,
}: HeroSectionProps) {
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const total = STORE_PHOTOS.length;
  const activePhoto = STORE_PHOTOS[currentIndex];

  const handlePrev = () => {
    onChangeIndex((currentIndex - 1 + total) % total);
  };

  const handleNext = () => {
    onChangeIndex((currentIndex + 1) % total);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) handlePrev();
      else handleNext();
    }
    setTouchStartX(null);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (e.target === sliderRef.current) {
        e.preventDefault();
        onOpenLightbox(currentIndex);
      }
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-10 sm:pb-16">
      {/* Main Open Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Editorial Headline & CTAs */}
        <div className="lg:col-span-6 flex flex-col justify-center gap-6 sm:gap-7">
          {/* Quiet unboxed metadata line */}
          <div
            className="animate-fade-up flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-on-surface-variant"
            style={{ animationDelay: '40ms' }}
          >
            <span className="text-kesar-ink">{STORE_INFO.shortLocation}</span>
            <span aria-hidden="true" className="text-border-strong">·</span>
            <span className="text-secondary">{STORE_INFO.hoursShort}</span>
            <span aria-hidden="true" className="text-border-strong">·</span>
            <span className="font-mono tabular-nums text-white/90">
              {STORE_INFO.rating} Google Rating
            </span>
          </div>

          {/* Display Headline */}
          <h1
            className="animate-fade-up font-display font-extrabold text-[clamp(2.35rem,5.2vw,4.25rem)] leading-[1.06] tracking-[-0.03em] text-white text-balance"
            style={{ animationDelay: '130ms' }}
          >
            Everyday essentials,{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#ff9e44] via-[#ffe0b5] to-[#34d399] bg-clip-text text-transparent">
                5% to 50%
              </span>
              <span
                aria-hidden="true"
                className="block h-[3px] w-full rounded-full mt-1 tricolor-hairline opacity-95"
              />
            </span>{' '}
            below MRP.
          </h1>

          {/* Lead Copy */}
          <p
            className="animate-fade-up text-base sm:text-lg leading-relaxed text-on-surface-variant max-w-xl text-pretty"
            style={{ animationDelay: '220ms' }}
          >
            Welcome to {STORE_INFO.fullName} ({STORE_INFO.marathiName}). Shop fresh kitchen
            staples, cooking oils, home cleaners, and monthly family rations below printed MRP at
            Santaji Chauk.
          </p>

          {/* Action Controls */}
          <div
            className="animate-fade-up flex flex-wrap items-center gap-3 pt-1"
            style={{ animationDelay: '310ms' }}
          >
            <a
              href="#categories"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-all duration-200 shadow-[0_8px_28px_rgba(190,28,40,0.45)] hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d0b]"
            >
              <span>Explore Daily Needs</span>
              <ArrowDown
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-soft backdrop-blur-md border border-emerald-border text-secondary text-sm font-semibold hover:bg-[#34d399]/20 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{STORE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Right Modern Interactive Photo Frame */}
        <div
          ref={sliderRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Featured storefront photo viewer"
          className="animate-fade-up lg:col-span-6 flex flex-col gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar rounded-3xl"
          style={{ animationDelay: '180ms' }}
        >
          <SpotlightCard className="flex-1 rounded-3xl bg-[#101613]/80 backdrop-blur-md border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.48)]">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative h-72 sm:h-[420px] lg:h-full min-h-[340px] w-full overflow-hidden rounded-3xl select-none group"
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(currentIndex)}
                aria-label={`Expand photo: ${activePhoto.caption}`}
                className="block w-full h-full cursor-zoom-in focus-visible:outline-none"
              >
                <StoreImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fallbackLabel={activePhoto.caption}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </button>

              {/* Soft readability scrim at bottom */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none"
              />

              {/* Top controls */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white font-mono text-xs tabular-nums">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(currentIndex)}
                  aria-label="Open fullscreen photo"
                  className="pointer-events-auto w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/80 transition-all duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Prev / Next arrows */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous store photo"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/80 hover:scale-105 active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next store photo"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/80 hover:scale-105 active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>

              {/* Bottom caption overlay */}
              <div className="absolute bottom-4 inset-x-5 flex items-end justify-between gap-4 pointer-events-none">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#ffb36b]">{activePhoto.tag}</p>
                  <p className="font-display font-semibold text-base sm:text-lg text-white truncate">
                    {activePhoto.caption}
                  </p>
                </div>
                <a
                  href="#location"
                  className="pointer-events-auto hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-white/95 hover:text-secondary transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kanhan</span>
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Minimal sleek segmented progress pills */}
          <div
            className="flex items-center gap-2 px-1"
            role="group"
            aria-label="Select store photo"
          >
            {STORE_PHOTOS.map((photo, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onChangeIndex(index)}
                  aria-label={`Show ${photo.thumbAlt}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar ${
                    isActive
                      ? 'flex-[2.2] tricolor-hairline shadow-[0_0_12px_rgba(255,148,54,0.45)]'
                      : 'flex-1 bg-white/18 hover:bg-white/35'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-width Architectural Metrics Strip */}
      <ScrollReveal className="mt-10 sm:mt-14">
        <SpotlightCard className="rounded-2xl bg-[#101613]/72 backdrop-blur-xl border border-white/10 shadow-[0_14px_40px_rgba(0,0,0,0.32)]">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="px-6 py-5 sm:py-6 flex flex-col gap-1 transition-colors duration-200 hover:bg-[#ff9436]/[0.06]">
              <p className="font-mono font-bold text-2xl sm:text-3xl tracking-tight text-kesar-ink tabular-nums">
                5–50%
              </p>
              <p className="text-sm text-on-surface-variant">
                Savings below printed MRP across every aisle
              </p>
            </div>
            <div className="px-6 py-5 sm:py-6 flex flex-col gap-1 transition-colors duration-200 hover:bg-[#34d399]/[0.06]">
              <p className="font-mono font-bold text-2xl sm:text-3xl tracking-tight text-secondary tabular-nums">
                {STORE_INFO.hoursRange}
              </p>
              <p className="text-sm text-on-surface-variant">
                Open daily at Santaji Chauk, Kanhan
              </p>
            </div>
            <div className="px-6 py-5 sm:py-6 flex flex-col gap-1 transition-colors duration-200 hover:bg-white/[0.04]">
              <p className="font-mono font-bold text-2xl sm:text-3xl tracking-tight text-white tabular-nums">
                {STORE_INFO.rating} / 5.0
              </p>
              <p className="text-sm text-on-surface-variant">
                Rated by neighborhood families on Google Maps
              </p>
            </div>
          </div>
        </SpotlightCard>
      </ScrollReveal>
    </section>
  );
}
