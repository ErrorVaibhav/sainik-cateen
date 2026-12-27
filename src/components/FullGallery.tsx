import { useState, useEffect, useMemo, useRef } from 'react';
import { RefreshCw, ExternalLink, Maximize2, Images, MapPin } from 'lucide-react';
import { STORE_CONFIG, type GalleryPhoto } from '../data/storeConfig';
import { StoreImage } from './StoreImage';
import { ScrollReveal } from './ScrollReveal';
import { useGoogleMapsPhotos, type GooglePhotosStatus } from '../hooks/useGoogleMapsPhotos';

type GalleryTab = 'all' | 'storefront' | 'inside' | 'google_maps';

export interface GoogleMapsSyncState {
  photos: GalleryPhoto[];
  status: GooglePhotosStatus;
  placeMapsUri: string | null;
  errorMessage: string | null;
  syncNow: () => Promise<void>;
  hasLibrary: boolean;
}

interface GoogleMapsPhotoBridgeProps {
  onStateChange: (state: GoogleMapsSyncState) => void;
}

/**
 * Rendered ONLY inside <APIProvider> so `useMapsLibrary('places')` never errors
 * on static builds without VITE_GOOGLE_MAPS_API_KEY.
 */
export function GoogleMapsPhotoBridge({ onStateChange }: GoogleMapsPhotoBridgeProps) {
  const sync = useGoogleMapsPhotos();

  useEffect(() => {
    onStateChange({
      photos: sync.photos,
      status: sync.status,
      placeMapsUri: sync.placeMapsUri,
      errorMessage: sync.errorMessage,
      syncNow: sync.syncNow,
      hasLibrary: sync.hasLibrary,
    });
  }, [
    onStateChange,
    sync.photos,
    sync.status,
    sync.placeMapsUri,
    sync.errorMessage,
    sync.syncNow,
    sync.hasLibrary,
  ]);

  return null;
}

interface FullGalleryProps {
  mapsEnabled: boolean;
  mapsSync: GoogleMapsSyncState;
  onOpenLightbox: (photos: readonly GalleryPhoto[], index: number) => void;
}

export function FullGallery({
  mapsEnabled,
  mapsSync,
  onOpenLightbox,
}: FullGalleryProps) {
  const [activeTab, setActiveTab] = useState<GalleryTab>('all');
  const sectionRef = useRef<HTMLElement>(null);
  const autoSyncedRef = useRef(false);

  // Lazy auto-sync once when the visitor scrolls near the gallery section
  useEffect(() => {
    if (!mapsEnabled || !mapsSync.hasLibrary || autoSyncedRef.current) return;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !autoSyncedRef.current) {
          autoSyncedRef.current = true;
          void mapsSync.syncNow();
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mapsEnabled, mapsSync.hasLibrary, mapsSync.syncNow]);

  const localPhotos = STORE_CONFIG.allPhotos;
  const googlePhotos = mapsSync.photos;

  const allCombined = useMemo(
    () => [...localPhotos, ...googlePhotos],
    [localPhotos, googlePhotos]
  );

  const visiblePhotos = useMemo(() => {
    switch (activeTab) {
      case 'storefront':
        return localPhotos.filter((p) => p.category === 'storefront');
      case 'inside':
        return localPhotos.filter((p) => p.category === 'interior' || p.category === 'shelves');
      case 'google_maps':
        return googlePhotos;
      case 'all':
      default:
        return allCombined;
    }
  }, [activeTab, localPhotos, googlePhotos, allCombined]);

  const mapsLinkUrl = mapsSync.placeMapsUri ?? STORE_CONFIG.maps.directionsUrl;

  const tabs: { id: GalleryTab; label: string; count: number }[] = [
    { id: 'all', label: 'All Photos', count: allCombined.length },
    {
      id: 'storefront',
      label: 'Storefront',
      count: localPhotos.filter((p) => p.category === 'storefront').length,
    },
    {
      id: 'inside',
      label: 'Interior & Shelves',
      count: localPhotos.filter((p) => p.category === 'interior' || p.category === 'shelves').length,
    },
    { id: 'google_maps', label: 'Google Maps', count: googlePhotos.length },
  ];

  const handleTabSelect = (tabId: GalleryTab) => {
    setActiveTab(tabId);
    if (
      tabId === 'google_maps' &&
      mapsEnabled &&
      mapsSync.hasLibrary &&
      mapsSync.status === 'idle'
    ) {
      autoSyncedRef.current = true;
      void mapsSync.syncNow();
    }
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="scroll-mt-20 py-20 sm:py-24 bg-[#F2EFE8]/60 border-t border-[#E4DFD4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Google Maps Sync Actions */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-8 bg-[#1B5E3A]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B5E3A]">
                Complete Canteen Gallery
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141914] leading-tight">
              Every Photo of Sainik Canteen Kanhan
            </h2>
            <p className="mt-3 text-sm sm:text-[16px] text-[#4A4F47] leading-relaxed">
              Browse all uploaded store photos alongside live photos synced directly from our Google Maps listing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {mapsEnabled && (
              <button
                type="button"
                onClick={() => {
                  autoSyncedRef.current = true;
                  void mapsSync.syncNow();
                }}
                disabled={mapsSync.status === 'loading' || !mapsSync.hasLibrary}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#FAF8F4] text-[#141914] border border-[#D4CEC0] text-xs sm:text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer disabled:cursor-wait"
              >
                <RefreshCw
                  className={`w-4 h-4 text-[#1B5E3A] shrink-0 ${
                    mapsSync.status === 'loading' ? 'animate-spin' : ''
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {mapsSync.status === 'loading'
                    ? 'Syncing Maps…'
                    : mapsSync.status === 'synced'
                      ? 'Refresh Google Maps'
                      : 'Sync Google Maps'}
                </span>
              </button>
            )}

            <a
              href={mapsLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#D96B27] hover:bg-[#BE581A] text-white text-xs sm:text-sm font-semibold transition-colors shadow-[0_6px_16px_rgba(217,107,39,0.24)]"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View on Google Maps</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Clean Underline Filter Bar */}
        <div
          className="flex items-center gap-6 overflow-x-auto border-b border-[#DDD6C7] mb-8"
          role="tablist"
          aria-label="Filter canteen gallery photos"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabSelect(tab.id)}
                className={`relative pb-3.5 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#141914]'
                    : 'text-[#4A4F47] hover:text-[#141914]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`ml-1.5 text-xs tabular-nums ${
                    isActive ? 'text-[#D96B27]' : 'text-[#7B8077]'
                  }`}
                >
                  ({tab.count})
                </span>
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#D96B27]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Empty / Loading / Error states for the Google Maps tab */}
        {activeTab === 'google_maps' && visiblePhotos.length === 0 ? (
          <div className="bg-white border border-[#E4DFD4] rounded-2xl p-10 sm:p-12 text-center flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#EAF3ED] flex items-center justify-center">
              {mapsSync.status === 'loading' ? (
                <RefreshCw className="w-5 h-5 text-[#1B5E3A] animate-spin" aria-hidden="true" />
              ) : (
                <MapPin className="w-5 h-5 text-[#1B5E3A]" aria-hidden="true" />
              )}
            </div>
            <h3 className="text-lg font-bold text-[#141914]">
              {!mapsEnabled
                ? 'Live Google Maps sync is unavailable on this preview'
                : mapsSync.status === 'loading'
                  ? 'Fetching latest photos from Google Maps…'
                  : mapsSync.status === 'error'
                    ? mapsSync.errorMessage || 'Unable to sync photos right now'
                    : 'No additional photos returned from Google Maps'}
            </h3>
            <p className="text-sm text-[#4A4F47] max-w-md leading-relaxed">
              {!mapsEnabled
                ? 'All uploaded canteen photos are shown under All Photos. You can also browse every visitor photo directly on Google Maps.'
                : 'You can retry syncing anytime or open the Sainik Canteen Kanhan listing on Google Maps to see every uploaded photo.'}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              {mapsEnabled && mapsSync.status !== 'loading' && (
                <button
                  type="button"
                  onClick={() => void mapsSync.syncNow()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1B5E3A] hover:bg-[#154A2E] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>Try Again</span>
                </button>
              )}
              <a
                href={mapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D96B27] hover:bg-[#BE581A] text-white text-sm font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Open Google Maps Photos</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {visiblePhotos.map((photo, index) => {
              const isGoogle = photo.source === 'google_maps';
              return (
                <ScrollReveal key={photo.id} delayMs={Math.min(index * 45, 240)}>
                  <article className="group h-full flex flex-col bg-white border border-[#E4DFD4] rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(20,25,20,0.04)] hover:border-[#C9C2B3] hover:shadow-[0_14px_32px_rgba(20,25,20,0.09)] hover:-translate-y-0.5 transition-all duration-300">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(visiblePhotos, index)}
                      aria-label={`View full photo: ${photo.caption}`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#141914] block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27]"
                    >
                      <StoreImage
                        src={photo.src}
                        alt={photo.alt}
                        fallbackLabel={photo.caption}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <span
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#141914]/65 backdrop-blur-xs border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                        aria-hidden="true"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.1em]">
                        <span className={isGoogle ? 'text-[#1B5E3A]' : 'text-[#D96B27]'}>
                          {isGoogle ? 'Synced · Google Maps' : photo.slotLabel}
                        </span>
                        {isGoogle && (
                          <MapPin className="w-3.5 h-3.5 text-[#1B5E3A] shrink-0" aria-hidden="true" />
                        )}
                      </div>

                      <h3 className="mt-1.5 text-[15px] sm:text-base font-bold text-[#141914] leading-snug">
                        {photo.caption}
                      </h3>

                      {/* Required author attributions for Google Maps Place photos */}
                      {isGoogle && photo.authorAttributions && photo.authorAttributions.length > 0 ? (
                        <p className="mt-auto pt-3 text-xs text-[#4A4F47] leading-relaxed">
                          Photo by{' '}
                          {photo.authorAttributions.map((attr, attrIdx) => (
                            <span key={`${attr.displayName}-${attrIdx}`}>
                              {attrIdx > 0 && ', '}
                              {attr.uri ? (
                                <a
                                  href={attr.uri}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-[#1B5E3A] hover:underline"
                                >
                                  {attr.displayName}
                                </a>
                              ) : (
                                <span className="font-semibold text-[#141914]">
                                  {attr.displayName}
                                </span>
                              )}
                            </span>
                          ))}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-xs sm:text-[13px] text-[#4A4F47] leading-relaxed">
                          {photo.description}
                        </p>
                      )}
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        )}

        {/* Quiet Sync Summary Footnote */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4A4F47]">
          <p className="inline-flex items-center gap-2">
            <Images className="w-4 h-4 text-[#1B5E3A] shrink-0" aria-hidden="true" />
            <span>
              Showing {visiblePhotos.length}{' '}
              {visiblePhotos.length === 1 ? 'photo' : 'photos'}
              {mapsSync.status === 'synced' && googlePhotos.length > 0
                ? ` · ${googlePhotos.length} synced live from Google Maps`
                : ''}
            </span>
          </p>
          {mapsSync.status === 'error' && activeTab !== 'google_maps' && (
            <span className="text-[#9E4615] font-medium">
              {mapsSync.errorMessage}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
