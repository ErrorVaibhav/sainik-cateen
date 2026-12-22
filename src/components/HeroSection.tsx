import { useState, useRef, useEffect, type TouchEvent, type KeyboardEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowDown,
  Phone,
  Maximize2,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import { STORE_INFO, STORE_PHOTOS } from '../data/storeData';
import { StoreImage } from './StoreImage';
import { SpotlightCard } from './SpotlightCard';
import { ScrollReveal } from './ScrollReveal';

const AUTO_SLIDE_INTERVAL_MS = 3000;

interface HeroSectionProps {
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onOpenLightbox: (index: number) => void;
  isPaused?: boolean;
}

export function HeroSection({
  currentIndex,
  onChangeIndex,
  onOpenLightbox,
  isPaused = false,
}: HeroSectionProps) {
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const total = STORE_PHOTOS.length;
  const activePhoto = STORE_PHOTOS[currentIndex];
  const shouldAutoAdvance = total > 1 && isAutoPlaying && !isPaused && !isHovered && !isTabHidden;

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Preload the next slide so auto-transitions appear immediately without blank flashes
  useEffect(() => {
    if (total <= 1) return;
    const nextPhoto = STORE_PHOTOS[(currentIndex + 1) % total];
    const preload = new Image();
    preload.src = nextPhoto.src;
  }, [currentIndex, total]);

  // Resettable 4s auto-advance interval
  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const timer = window.setTimeout(() => {
      onChangeIndex((currentIndex + 1) % total);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [shouldAutoAdvance, currentIndex, total, onChangeIndex]);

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
            className="animate-fade-up flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]"
            style={{ animationDelay: '40ms' }}
          >
            <span>{STORE_INFO.shortLocation}</span>
            <span aria-hidden="true" className="text-white/60">·</span>
            <span>{STORE_INFO.hoursShort}</span>
            <span aria-hidden="true" className="text-white/60">·</span>
            <span className="font-mono tabular-nums">{STORE_INFO.rating} Google Rating</span>
          </div>

          {/* Display Headline */}
          <h1
            className="animate-fade-up font-display font-extrabold text-[clamp(2.35rem,5.2vw,4.25rem)] leading-[1.06] tracking-[-0.03em] text-white text-balance drop-shadow-[0_3px_14px_rgba(0,0,0,0.35)]"
            style={{ animationDelay: '130ms' }}
          >
            Everyday essentials,{' '}
            <span className="relative inline-block text-white">
              <span>5% to 50%</span>
              <span
                aria-hidden="true"
                className="block h-[4px] w-full rounded-full mt-1 bg-white/90 shadow-[0_2px_10px_rgba(0,0,0,0.28)]"
              />
            </span>{' '}
            below MRP.
          </h1>

          {/* Lead Copy */}
          <p
            className="animate-fade-up text-base sm:text-lg leading-relaxed text-white/95 max-w-xl text-pretty drop-shadow-[0_1px_8px_rgba(0,0,0,0.32)]"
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
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-all duration-200 shadow-[0_8px_28px_rgba(0,0,0,0.38)] hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d0b]"
            >
              <span>Explore Daily Needs</span>
              <ArrowDown
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#090d0b]/75 backdrop-blur-md border border-white/25 text-white text-sm font-semibold hover:bg-[#090d0b]/90 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shadow-[0_6px_20px_rgba(0,0,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{STORE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Right Modern Interactive Photo Frame */}
        <div
          ref={sliderRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="Featured storefront photo viewer"
          className="animate-fade-up lg:col-span-6 flex flex-col justify-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar rounded-3xl"
          style={{ animationDelay: '180ms' }}
        >
          <SpotlightCard className="rounded-3xl bg-[#09120e] border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.48)]">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl select-none group bg-[#09120e]"
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(currentIndex)}
                aria-label={`Expand photo: ${activePhoto.caption}`}
                className="block w-full h-full cursor-zoom-in focus-visible:outline-none"
              >
                <StoreImage
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fallbackLabel={activePhoto.caption}
                  priority
                  className="w-full h-full object-cover slide-fade-in"
                />
              </button>

              {/* Soft readability scrim strictly along bottom edge */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/78 via-black/28 to-transparent pointer-events-none"
              />

              {/* Top controls */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white font-mono text-xs tabular-nums">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-2 pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => setIsAutoPlaying((prev) => !prev)}
                    aria-label={isAutoPlaying ? 'Pause automatic slideshow' : 'Play automatic slideshow'}
                    aria-pressed={!isAutoPlaying}
                    className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/80 transition-all duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar"
                  >
                    {isAutoPlaying ? (
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="w-3.5 h-3.5 translate-x-[0.5px]" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(currentIndex)}
                    aria-label="Open fullscreen photo"
                    className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/80 transition-all duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar"
                  >
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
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
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar ${
                    isActive
                      ? 'flex-[2.2] bg-white/25 shadow-[0_0_12px_rgba(255,148,54,0.35)]'
                      : 'flex-1 bg-white/18 hover:bg-white/35'
                  }`}
                >
                  {isActive && (
                    <span
                      key={`${photo.id}-${shouldAutoAdvance ? 'play' : 'pause'}`}
                      aria-hidden="true"
                      className={`block h-full w-full tricolor-hairline ${
                        shouldAutoAdvance ? 'slide-progress-fill' : ''
                      }`}
                    />
                  )}
                </button>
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
                Savings below printed MRP on every item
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
