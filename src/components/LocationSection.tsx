import { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  ArrowUpRight,
  Compass,
  Copy,
  Check,
} from 'lucide-react';
import { STORE_INFO, LOCATION_IMAGE } from '../data/storeData';
import { StoreImage } from './StoreImage';
import { SpotlightCard } from './SpotlightCard';
import { ScrollReveal } from './ScrollReveal';

interface LocationSectionProps {
  onOpenStorefrontPhoto: () => void;
}

export function LocationSection({ onOpenStorefrontPhoto }: LocationSectionProps) {
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);

  const handleCopy = async (field: 'address' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="location" className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-20 sm:pb-28">
      <ScrollReveal>
        <SpotlightCard className="rounded-3xl bg-[#101613]/78 backdrop-blur-xl border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.48)]">
          <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Details Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-7">
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold tracking-wider text-secondary">
                  Find Us on Google Maps
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white text-balance">
                  Visit {STORE_INFO.fullName}
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant text-pretty">
                  Located conveniently at Santaji Chauk with direct roadside entry and quick access
                  for daily and monthly ration shopping.
                </p>
              </div>

              <dl className="flex flex-col divide-y divide-white/10 border-y border-white/10">
                <div className="py-4 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <MapPin className="w-4 h-4 text-kesar mt-1 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-on-surface-variant">Address</dt>
                      <dd className="text-sm text-white/95 mt-0.5 leading-relaxed">
                        {STORE_INFO.address}
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('address', STORE_INFO.address)}
                    aria-label="Copy store address"
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-on-surface-variant hover:text-secondary hover:bg-emerald-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                        <span className="text-secondary">Copied</span>
                      </>
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <Clock className="w-4 h-4 text-secondary mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-on-surface-variant">Store Hours</dt>
                    <dd className="text-sm text-white/95 mt-0.5">{STORE_INFO.hoursDisplay}</dd>
                  </div>
                </div>

                <div className="py-4 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Phone className="w-4 h-4 text-secondary mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-on-surface-variant">Phone</dt>
                      <dd className="font-mono text-sm text-white/95 tabular-nums mt-0.5">
                        <a
                          href={STORE_INFO.phoneHref}
                          className="hover:text-secondary transition-colors"
                        >
                          {STORE_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', STORE_INFO.phoneDisplay)}
                    aria-label="Copy store phone number"
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-on-surface-variant hover:text-secondary hover:bg-emerald-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                        <span className="text-secondary">Copied</span>
                      </>
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </dl>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-all duration-200 shadow-[0_8px_24px_rgba(190,28,40,0.42)] hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar focus-visible:ring-offset-2 focus-visible:ring-offset-[#101613]"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={STORE_INFO.streetViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-kesar-soft text-kesar-ink border border-kesar-border text-sm font-semibold hover:bg-[#ff9436]/25 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar"
                >
                  <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Street View</span>
                </a>
              </div>
            </div>

            {/* Right Tall Storefront Preview */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="group relative flex-1 min-h-[280px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-white/12">
                <button
                  type="button"
                  onClick={onOpenStorefrontPhoto}
                  aria-label="Expand storefront entrance photo"
                  className="block w-full h-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-kesar"
                >
                  <StoreImage
                    src={LOCATION_IMAGE.src}
                    alt={LOCATION_IMAGE.alt}
                    fallbackLabel="New Store Entrance · Santaji Chauk, Kanhan"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"
                />

                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white font-mono text-xs tabular-nums pointer-events-none">
                  {STORE_INFO.coordinates}
                </div>

                <div className="absolute bottom-4 inset-x-5 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#ffb36b]">New Store Entrance</p>
                    <p className="font-display font-semibold text-base text-white">
                      Santaji Chauk, Kanhan · 441401
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-semibold text-white">
                    <a
                      href={STORE_INFO.streetViewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-kesar-ink transition-colors whitespace-nowrap"
                    >
                      <span>Street View</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={STORE_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-secondary transition-colors whitespace-nowrap"
                    >
                      <span>Directions</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </ScrollReveal>
    </section>
  );
}
