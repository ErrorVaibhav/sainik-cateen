import { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  CornerUpRight,
  Compass,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { STORE_INFO, LOCATION_IMAGE } from '../data/storeData';
import { StoreImage } from './StoreImage';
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
      // Clipboard API unavailable in restricted contexts — keep UI calm
    }
  };

  return (
    <section
      id="location"
      className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl pt-4 sm:pt-10 pb-10 sm:pb-16"
    >
      <ScrollReveal>
        <div className="rounded-xl bg-surface-container-lowest/95 border border-emerald-border/70 shadow-[0_10px_36px_rgba(20,107,58,0.06)] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Details Column */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            <div>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-soft border border-emerald-border/70 text-on-secondary-container font-label text-label-sm mb-3">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Find Us on Google Maps</span>
              </span>
              <h2 className="font-headline text-headline-md sm:text-headline-lg text-on-surface">
                <span className="sm:hidden">Google Maps &amp; Store Info</span>
                <span className="hidden sm:inline">Visit {STORE_INFO.fullName}</span>
              </h2>
            </div>

            <dl className="flex flex-col gap-3.5 sm:gap-4 pt-2 border-t border-outline-variant/80">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <MapPin className="w-5 h-5 text-kesar mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="font-label text-label-sm text-on-surface-variant">Address</dt>
                    <dd className="font-body text-body-md text-on-surface">
                      {STORE_INFO.address}
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('address', STORE_INFO.address)}
                  aria-label="Copy store address"
                  className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md text-label-sm font-label text-on-surface-variant hover:text-secondary hover:bg-emerald-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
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

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-secondary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="font-label text-label-sm text-on-surface-variant">Store Hours</dt>
                  <dd className="font-body text-body-md text-on-surface">
                    {STORE_INFO.hoursDisplay}
                  </dd>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <Phone className="w-5 h-5 text-secondary mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-label text-label-sm text-on-surface-variant">Phone</dt>
                    <dd className="font-price text-body-md text-on-surface tabular-nums">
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
                  className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md text-label-sm font-label text-on-surface-variant hover:text-secondary hover:bg-emerald-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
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

            {/* Action Buttons */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 pt-1 sm:pt-2">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-3 rounded-md bg-primary text-on-primary font-label hover:bg-primary-container transition-colors duration-120 ease-out whitespace-nowrap shadow-[0_4px_14px_rgba(132,9,18,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <CornerUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-label-lg sm:hidden">Google Maps</span>
                <span className="text-label-lg hidden sm:inline">Open in Google Maps</span>
              </a>
              <a
                href={STORE_INFO.streetViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-3 rounded-md bg-kesar-soft text-kesar-ink border border-kesar-border font-label hover:bg-surface-variant transition-colors duration-120 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar"
              >
                <Compass className="w-4 h-4 text-kesar shrink-0" aria-hidden="true" />
                <span className="text-label-lg">Street View</span>
              </a>
              <a
                href={STORE_INFO.phoneHref}
                className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-emerald-soft text-on-secondary-container border border-emerald-border font-label hover:bg-secondary-container transition-colors duration-120 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span className="text-label-lg">Call Store</span>
              </a>
            </div>
          </div>

          {/* Right Storefront & Map Preview Card */}
          <div className="lg:col-span-7">
            <div className="rounded-lg overflow-hidden border border-outline-variant/85 bg-surface-container-low flex flex-col">
              <div className="relative">
                <button
                  type="button"
                  onClick={onOpenStorefrontPhoto}
                  aria-label="Expand storefront entrance photo"
                  className="block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                >
                  <StoreImage
                    src={LOCATION_IMAGE.src}
                    alt={LOCATION_IMAGE.alt}
                    fallbackLabel="New Store Entrance · Santaji Chauk, Kanhan"
                    loading="lazy"
                    className="w-full h-48 sm:h-80 object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </button>
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-inverse-surface/90 text-inverse-on-surface font-label text-label-sm pointer-events-none">
                  <MapPin className="w-3.5 h-3.5 text-kesar shrink-0" aria-hidden="true" />
                  <span>Santaji Chauk, Kanhan · 441401</span>
                </div>
              </div>

              <div className="px-3 sm:px-4 py-2.5 sm:py-3 bg-surface-container-low border-t border-outline-variant/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <span className="font-label text-label-sm text-on-surface-variant">
                  <span className="sm:hidden">New Store Entrance · Santaji Chauk, Kanhan</span>
                  <span className="hidden sm:inline">
                    New Store Entrance · Click to open live map or Street View
                  </span>
                </span>
                <div className="hidden sm:flex items-center gap-4 shrink-0">
                  <a
                    href={STORE_INFO.streetViewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-label text-label-sm text-kesar-ink hover:underline whitespace-nowrap"
                  >
                    <span>Street View</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-label text-label-sm text-secondary hover:underline whitespace-nowrap"
                  >
                    <span>Full Map</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
