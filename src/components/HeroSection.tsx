import { useState, useRef, type TouchEvent, type KeyboardEvent } from 'react';
import {
  Star,
  MapPin,
  ChevronLeft,
  ChevronRight,
  CornerUpRight,
  Phone,
  Maximize2,
} from 'lucide-react';
import { STORE_INFO, STORE_PHOTOS } from '../data/storeData';
import { StoreImage } from './StoreImage';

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
      if (delta > 0) {
        handlePrev();
      } else {
        handleNext();
      }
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
    <section className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl pt-5 sm:pt-10 pb-6 sm:pb-12">
      <div className="rounded-xl bg-surface-container-lowest/95 border border-outline-variant/80 shadow-[0_10px_36px_rgba(34,27,24,0.06)] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
        {/* Left Info Column */}
        <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
          {/* Badges Row */}
          <div
            className="animate-fade-up flex flex-wrap items-center gap-2 sm:gap-3"
            style={{ animationDelay: '60ms' }}
          >
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-soft border border-emerald-border/70 text-on-secondary-container font-label"
            >
              <span className="w-2 h-2 rounded-full bg-secondary shrink-0" aria-hidden="true" />
              <span className="text-label-sm sm:hidden">Opens 10:00 AM</span>
              <span className="text-label-sm hidden sm:inline">{STORE_INFO.hoursShort}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-kesar-soft border border-kesar-border/70 text-kesar-ink font-label">
              <Star
                className="w-3.5 h-3.5 text-kesar fill-kesar shrink-0"
                aria-hidden="true"
              />
              <span className="text-label-sm tabular-nums sm:hidden">{STORE_INFO.rating}</span>
              <span className="text-label-sm tabular-nums hidden sm:inline">
                {STORE_INFO.rating} Google Rating
              </span>
            </span>
          </div>

          {/* Headline */}
          <h1
            className="animate-fade-up font-display text-display-lg-mobile sm:text-display-lg text-on-surface text-balance"
            style={{ animationDelay: '150ms' }}
          >
            <span className="sm:hidden">
              Daily needs at <span className="text-primary">5% to 50% off</span> MRP.
            </span>
            <span className="hidden sm:inline">
              All daily needs at <span className="text-primary">5% to 50% off</span> MRP.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-fade-up font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-prose text-pretty"
            style={{ animationDelay: '240ms' }}
          >
            <span className="sm:hidden">
              Santaji Chauk, Kanhan — groceries, cooking oils, and household essentials below MRP
              every day.
            </span>
            <span className="hidden sm:inline">
              Welcome to {STORE_INFO.fullName} ({STORE_INFO.marathiName}) at our new Santaji Chauk
              location. Shop kitchen staples, cooking oils, household cleaners, and everyday
              essentials below printed MRP.
            </span>
          </p>

          {/* Desktop Action Buttons */}
          <div
            className="animate-fade-up hidden sm:flex flex-wrap items-center gap-3 pt-1"
            style={{ animationDelay: '330ms' }}
          >
            <a
              href="#categories"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-primary text-on-primary font-label hover:bg-primary-container transition-colors duration-120 ease-out whitespace-nowrap shrink-0 shadow-[0_4px_14px_rgba(132,9,18,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="text-label-lg">Explore Daily Needs</span>
            </a>
            <a
              href="#location"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-emerald-soft text-on-surface border border-emerald-border font-label hover:bg-secondary-container transition-colors duration-120 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <MapPin className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span className="text-label-lg">Google Maps &amp; Street View</span>
            </a>
          </div>

          {/* Desktop 3-Tile Summary */}
          <div
            className="animate-fade-up hidden sm:grid grid-cols-3 gap-3 pt-2"
            style={{ animationDelay: '420ms' }}
          >
            <div className="rounded-md bg-kesar-soft/80 border border-kesar-border/80 p-3 text-center transition-transform duration-150 hover:-translate-y-0.5">
              <p className="font-price text-price-lg text-kesar-ink tabular-nums">5–50%</p>
              <p className="font-label text-label-sm text-on-surface-variant">Off MRP</p>
            </div>
            <div className="rounded-md bg-emerald-soft/85 border border-emerald-border/80 p-3 text-center transition-transform duration-150 hover:-translate-y-0.5">
              <p className="font-price text-price-lg text-secondary tabular-nums">10 AM</p>
              <p className="font-label text-label-sm text-on-surface-variant">Opens Daily</p>
            </div>
            <div className="rounded-md bg-surface-container-low border border-outline-variant p-3 text-center transition-transform duration-150 hover:-translate-y-0.5">
              <p className="font-price text-price-lg text-on-surface tabular-nums">
                {STORE_INFO.rating}★
              </p>
              <p className="font-label text-label-sm text-on-surface-variant">Google Maps</p>
            </div>
          </div>
        </div>

        {/* Right Interactive 6-Photo Store Slider */}
        <div
          ref={sliderRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Store photo gallery slider"
          className="animate-fade-up lg:col-span-7 flex flex-col gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
          style={{ animationDelay: '210ms' }}
        >
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative rounded-lg sm:rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low select-none"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(currentIndex)}
              aria-label={`View full size: ${activePhoto.caption}`}
              className="block w-full text-left group cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
            >
              <StoreImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.caption}
                className="w-full h-52 sm:h-96 object-cover transition-opacity duration-200"
              />
              <span className="hidden sm:inline-flex items-center gap-1.5 absolute top-3 right-3 px-2.5 py-1 rounded-full bg-inverse-surface/90 text-inverse-on-surface font-label text-label-sm opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View photo</span>
              </span>
            </button>

            {/* Counter Pill */}
            <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-inverse-surface text-inverse-on-surface font-price text-label-sm tabular-nums pointer-events-none">
              {currentIndex + 1} / {total}
            </div>

            {/* Prev / Next Controls */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous store photo"
              className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface flex items-center justify-center hover:bg-surface-container active:scale-95 transition-all duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next store photo"
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface flex items-center justify-center hover:bg-surface-container active:scale-95 transition-all duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Caption Bar */}
            <div className="px-3 sm:px-4 py-2 sm:py-2.5 bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-on-surface truncate">
                {activePhoto.caption}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant hidden sm:inline whitespace-nowrap shrink-0">
                {activePhoto.tag}
              </span>
            </div>
          </div>

          {/* Mobile Dot Indicators */}
          <div
            className="flex sm:hidden items-center justify-center gap-1.5"
            role="group"
            aria-label="Slide indicators"
          >
            {STORE_PHOTOS.map((photo, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onChangeIndex(index)}
                  aria-label={`Photo ${index + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive ? 'w-6 bg-primary' : 'w-2 bg-outline-variant hover:bg-outline'
                  }`}
                />
              );
            })}
          </div>

          {/* Desktop 6-Thumbnail Strip */}
          <div
            className="hidden sm:grid grid-cols-6 gap-2"
            role="group"
            aria-label="Store photo thumbnails"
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
                  className={`rounded-md overflow-hidden transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? 'border-2 border-primary opacity-100'
                      : 'border border-outline-variant opacity-75 hover:opacity-100'
                  }`}
                >
                  <StoreImage
                    src={photo.src}
                    alt={photo.thumbAlt}
                    fallbackLabel={photo.thumbAlt}
                    className="w-full h-14 object-cover"
                  />
                </button>
              );
            })}
          </div>

          {/* Mobile 2-Button Action Row */}
          <div className="grid sm:hidden grid-cols-2 gap-3 pt-1">
            <a
              href="#location"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-primary text-on-primary font-label hover:bg-primary-container transition-colors duration-120"
            >
              <CornerUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-label-lg">Directions</span>
            </a>
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-surface-container-low text-on-surface border border-outline-variant font-label hover:bg-surface-container transition-colors duration-120"
            >
              <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span className="text-label-lg">Call Store</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
