import { MapPin, Phone, Navigation, Clock, Star } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import { StoreImage } from './StoreImage';
import type { LivePlaceData } from '../hooks/useGoogleMapsPlace';

interface HeroProps {
  livePlace?: LivePlaceData;
}

export function Hero({ livePlace }: HeroProps) {
  const storeName = livePlace?.displayName ?? STORE_CONFIG.brand.name;
  const address = livePlace?.formattedAddress ?? STORE_CONFIG.contact.address;
  const phoneDisplay = livePlace?.phoneDisplay ?? STORE_CONFIG.contact.phoneDisplay;
  const phoneHref = livePlace?.phoneHref ?? STORE_CONFIG.contact.phoneHref;
  const hours = livePlace?.hoursSummary ?? STORE_CONFIG.contact.hours;
  const directionsUrl = livePlace?.googleMapsUri ?? STORE_CONFIG.maps.directionsUrl;
  const rating = livePlace?.rating ?? null;
  const reviewCount = livePlace?.userRatingCount ?? null;

  return (
    <section
      aria-label={`${storeName} introduction`}
      className="relative w-full overflow-hidden bg-[#141914]"
    >
      {/* Full-bleed storefront photograph */}
      <div className="absolute inset-0">
        <StoreImage
          src={STORE_CONFIG.hero.image}
          alt={STORE_CONFIG.hero.imageAlt}
          fallbackLabel={storeName}
          priority
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        {/* Warm charcoal scrim for strong legibility with zero blue cast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#111510]/94 via-[#151A14]/82 to-[#141914]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#111510]/88 via-transparent to-[#111510]/40"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          {/* Uploaded Emblem + Walk-in Badge + Live Google Maps Rating */}
          <div className="flex flex-wrap items-center gap-3.5 mb-7">
            <div className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full overflow-hidden border-2 border-[#E5B54D]/85 bg-white shadow-[0_10px_28px_rgba(0,0,0,0.45)] shrink-0">
              <img
                src={STORE_CONFIG.brand.emblemSrc}
                alt={STORE_CONFIG.brand.emblemAlt}
                className="w-full h-full object-cover scale-[1.09]"
              />
            </div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1B5E3A] text-white text-xs sm:text-[13px] font-semibold tracking-wide border border-[#8AD1A6]/30 shadow-sm">
              <span
                className="w-2 h-2 rounded-full bg-[#E5B54D] shrink-0"
                aria-hidden="true"
              />
              {STORE_CONFIG.hero.badge}
            </span>
            {rating !== null && (
              <a
                href="#reviews"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-[#FAF8F4] text-xs font-semibold backdrop-blur-xs transition-colors"
              >
                <Star className="w-3.5 h-3.5 fill-[#E5B54D] text-[#E5B54D]" aria-hidden="true" />
                <span className="tabular-nums">{rating.toFixed(1)}</span>
                {reviewCount !== null && (
                  <span className="text-[#E0DDD3] font-medium">({reviewCount})</span>
                )}
              </a>
            )}
          </div>

          {/* Primary Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#FAF8F4] leading-[1.08] text-balance">
            {STORE_CONFIG.hero.headline}
          </h1>

          {/* Veteran-owned Subheading */}
          <p className="mt-5 text-base sm:text-lg text-[#E6E3DB] leading-relaxed max-w-xl font-normal">
            {STORE_CONFIG.hero.subheading}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#D96B27] hover:bg-[#BE581A] text-white text-sm sm:text-[15px] font-semibold transition-all hover:-translate-y-0.5 shadow-[0_10px_26px_rgba(217,107,39,0.36)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B54D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141914]"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{STORE_CONFIG.hero.primaryCtaLabel}</span>
            </a>

            <a
              href={phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white/12 hover:bg-white/20 text-[#FAF8F4] border border-white/30 backdrop-blur-xs text-sm sm:text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B54D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141914]"
            >
              <Phone className="w-4 h-4 shrink-0 text-[#E5B54D]" aria-hidden="true" />
              <span>Call {phoneDisplay}</span>
            </a>
          </div>

          {/* Quiet Store Details Line — synced live from Google Maps when available */}
          <div className="mt-9 pt-6 border-t border-white/18 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-7 text-xs sm:text-[13px] text-[#E0DDD3]">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D96B27] shrink-0" aria-hidden="true" />
              <span>{address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#8AD1A6] shrink-0" aria-hidden="true" />
              <span>{hours}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
