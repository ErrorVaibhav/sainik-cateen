import { useState, useEffect, useCallback } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryShowcase } from './components/CategoryShowcase';
import { BrandsStrip } from './components/BrandsStrip';
import { InteriorGallery } from './components/InteriorGallery';
import { FullGallery } from './components/FullGallery';
import { ReviewsSection } from './components/ReviewsSection';
import { TrustStrip } from './components/TrustStrip';
import { DirectionsFooter } from './components/DirectionsFooter';
import { PhotoLightbox } from './components/PhotoLightbox';
import { SeoHead } from './components/SeoHead';
import { STORE_CONFIG, type GalleryPhoto } from './data/storeConfig';
import {
  useGoogleMapsPlace,
  EMPTY_LIVE_PLACE_DATA,
  type GoogleMapsPlaceSyncState,
} from './hooks/useGoogleMapsPlace';

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
const MAPS_ENABLED = GOOGLE_MAPS_API_KEY.length > 0;

const INITIAL_MAPS_SYNC: GoogleMapsPlaceSyncState = {
  data: EMPTY_LIVE_PLACE_DATA,
  status: 'idle',
  errorMessage: null,
  hasLibrary: false,
  lastSyncedAt: null,
  syncNow: async () => {},
};

function GoogleMapsPlaceBridge({
  onStateChange,
}: {
  onStateChange: (state: GoogleMapsPlaceSyncState) => void;
}) {
  const sync = useGoogleMapsPlace();

  useEffect(() => {
    onStateChange(sync);
  }, [
    onStateChange,
    sync.data,
    sync.status,
    sync.errorMessage,
    sync.hasLibrary,
    sync.lastSyncedAt,
    sync.syncNow,
  ]);

  return null;
}

export default function App() {
  const [lightboxPhotos, setLightboxPhotos] = useState<readonly GalleryPhoto[]>(
    STORE_CONFIG.interiorGallery
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [mapsSync, setMapsSync] = useState<GoogleMapsPlaceSyncState>(INITIAL_MAPS_SYNC);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleMapsSyncChange = useCallback((next: GoogleMapsPlaceSyncState) => {
    setMapsSync(next);
  }, []);

  const openLightbox = useCallback((photos: readonly GalleryPhoto[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const livePlace = mapsSync.data;

  const content = (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#141914]">
      <SeoHead livePlace={livePlace} />
      <ScrollProgressBar />

      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-[4px] z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        storeName={livePlace.displayName ?? STORE_CONFIG.brand.name}
        directionsUrl={livePlace.googleMapsUri ?? STORE_CONFIG.maps.directionsUrl}
      />

      <main className="flex-1">
        <Hero livePlace={livePlace} />
        <CategoryShowcase />
        <BrandsStrip />
        <InteriorGallery
          onSelectPhoto={(index) => openLightbox(STORE_CONFIG.interiorGallery, index)}
        />
        <FullGallery
          mapsEnabled={MAPS_ENABLED}
          mapsSync={mapsSync}
          onOpenLightbox={openLightbox}
        />
        <ReviewsSection mapsEnabled={MAPS_ENABLED} mapsSync={mapsSync} />
        <TrustStrip />
      </main>

      <DirectionsFooter livePlace={livePlace} />

      <PhotoLightbox
        photos={lightboxPhotos}
        isOpen={lightboxOpen}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );

  if (MAPS_ENABLED) {
    return (
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="en" region="IN">
        <GoogleMapsPlaceBridge onStateChange={handleMapsSyncChange} />
        {content}
      </APIProvider>
    );
  }

  return content;
}
