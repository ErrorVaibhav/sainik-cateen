import { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Copy, Check } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import { StoreGoogleMap, hasGoogleMapsApiKey } from './StoreGoogleMap';
import type { LivePlaceData } from '../hooks/useGoogleMapsPlace';

interface DirectionsFooterProps {
  livePlace?: LivePlaceData;
}

export function DirectionsFooter({ livePlace }: DirectionsFooterProps) {
  const [copied, setCopied] = useState(false);

  const storeName = livePlace?.displayName ?? STORE_CONFIG.brand.name;
  const address = livePlace?.formattedAddress ?? STORE_CONFIG.contact.address;
  const phoneDisplay = livePlace?.phoneDisplay ?? STORE_CONFIG.contact.phoneDisplay;
  const phoneHref = livePlace?.phoneHref ?? STORE_CONFIG.contact.phoneHref;
  const hoursSummary = livePlace?.hoursSummary ?? STORE_CONFIG.contact.hours;
  const weeklyHours = livePlace?.weekdayDescriptions ?? [];
  const directionsUrl = livePlace?.googleMapsUri ?? STORE_CONFIG.maps.directionsUrl;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const hasCustomEmbed = STORE_CONFIG.maps.embedIframeUrl.trim().length > 0;
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="visit-us"
      className="scroll-mt-20 bg-[#141914] text-[#FAF8F4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Store Info & Directions */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white border-2 border-[#E5B54D]/75 shrink-0 shadow-md overflow-hidden">
                <img
                  src={STORE_CONFIG.brand.emblemSrc}
                  alt={STORE_CONFIG.brand.emblemAlt}
                  className="w-full h-full object-cover scale-[1.09]"
                />
              </div>
              <div>
                <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#FAF8F4] leading-tight">
                  {storeName}
                </h2>
                <p className="text-sm font-medium text-[#8AD1A6] mt-0.5">
                  {STORE_CONFIG.brand.marathiName}
                </p>
              </div>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#8AD1A6]">
              <span
                className="w-2 h-2 rounded-full bg-[#E5B54D]"
                aria-hidden="true"
              />
              <span>{STORE_CONFIG.brand.tagline}</span>
            </p>

            {/* Real Store Details — auto-updated from Google Maps when available */}
            <dl className="mt-7 space-y-5 text-sm sm:text-[15px]">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs font-bold uppercase tracking-[0.1em] text-[#A9AFA4]">
                    Store Address
                  </dt>
                  <dd className="mt-1 text-[#FAF8F4] leading-relaxed">
                    {address}
                  </dd>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8CCC2] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#8AD1A6]" aria-hidden="true" />
                        <span className="text-[#8AD1A6]">Address copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.1em] text-[#A9AFA4]">
                    Call the Store
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={phoneHref}
                      className="text-base sm:text-lg font-bold text-[#FAF8F4] hover:text-[#E5B54D] transition-colors tracking-wide"
                    >
                      {phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.1em] text-[#A9AFA4]">
                    Opening Hours
                  </dt>
                  <dd className="mt-1 text-[#FAF8F4] leading-relaxed">
                    <p>{hoursSummary}</p>
                    {weeklyHours.length > 0 && (
                      <details className="mt-1.5 group">
                        <summary className="text-xs font-semibold text-[#C8CCC2] hover:text-[#FAF8F4] cursor-pointer select-none">
                          View full weekly schedule
                        </summary>
                        <ul className="mt-2 space-y-1 text-xs text-[#D5D8D0] pl-1 border-l border-white/15">
                          {weeklyHours.map((line) => (
                            <li key={line} className="pl-2.5 leading-snug">
                              {line}
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#D96B27] hover:bg-[#BE581A] text-white text-sm sm:text-[15px] font-semibold transition-all hover:-translate-y-0.5 shadow-[0_10px_24px_rgba(217,107,39,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B54D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141914]"
              >
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Open Directions in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Google Maps Container */}
          <div className="lg:col-span-7">
            <div className="h-[320px] sm:h-[380px] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#1F261F] shadow-[0_18px_42px_rgba(0,0,0,0.36)]">
              {hasCustomEmbed ? (
                <iframe
                  title={`${storeName} location on Google Maps`}
                  src={STORE_CONFIG.maps.embedIframeUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : hasGoogleMapsApiKey ? (
                <StoreGoogleMap livePlace={livePlace} />
              ) : (
                <iframe
                  title="Santaji chauk, Kanhan map location"
                  src={STORE_CONFIG.maps.fallbackIframeUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              )}
            </div>
            <p className="mt-3 text-xs text-[#A9AFA4] flex flex-wrap items-center justify-between gap-2">
              <span>Santaji chauk, Kanhan · Plus Code {STORE_CONFIG.contact.plusCode}</span>
              <a
                href={STORE_CONFIG.maps.streetViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E5B54D] hover:text-white underline underline-offset-2 transition-colors"
              >
                View Street View
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Tricolor Hairline & Copyright */}
      <div className="tricolor-top-bar w-full opacity-95" aria-hidden="true" />
      <div className="bg-[#0D110D]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A9AFA4]">
          <p>
            © {currentYear} {storeName}. All rights reserved.
          </p>
          <p className="text-[#C8CCC2]">
            {STORE_CONFIG.brand.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
