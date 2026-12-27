import { useState, useEffect, useCallback } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryShowcase } from './components/CategoryShowcase';
import { BrandsStrip } from './components/BrandsStrip';
import { InteriorGallery } from './components/InteriorGallery';
import {
  FullGallery,
  GoogleMapsPhotoBridge,
  type GoogleMapsSyncState,
} from './components/FullGallery';
import { TrustStrip } from './components/TrustStrip';
import { DirectionsFooter } from './components/DirectionsFooter';
import { PhotoLightbox } from './components/PhotoLightbox';
import { STORE_CONFIG, type GalleryPhoto } from './data/storeConfig';

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
const MAPS_ENABLED = GOOGLE_MAPS_API_KEY.length > 0;

const INITIAL_MAPS_SYNC: GoogleMapsSyncState = {
  photos: [],
  status: 'idle',
  placeMapsUri: null,
  errorMessage: null,
  syncNow: async () => {},
  hasLibrary: false,
};

export default function App() {
  const [lightboxPhotos, setLightboxPhotos] = useState<readonly GalleryPhoto[]>(
    STORE_CONFIG.interiorGallery
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [mapsSync, setMapsSync] = useState<GoogleMapsSyncState>(INITIAL_MAPS_SYNC);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleMapsSyncChange = useCallback((next: GoogleMapsSyncState) => {
    setMapsSync(next);
  }, []);

  const openLightbox = useCallback((photos: readonly GalleryPhoto[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const content = (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#141914]">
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

      <Header />

      <main className="flex-1">
        <Hero />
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
        <TrustStrip />
      </main>

      <DirectionsFooter />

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
        <GoogleMapsPhotoBridge onStateChange={handleMapsSyncChange} />
        {content}
      </APIProvider>
    );
  }

  return content;
}
