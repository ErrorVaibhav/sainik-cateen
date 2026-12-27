import { useState, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useMap,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, Compass, Crosshair, Layers, MapPin } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
export const hasGoogleMapsApiKey = GOOGLE_MAPS_API_KEY.length > 0;

const DEFAULT_ZOOM = 17;

type MapViewMode = 'roadmap' | 'hybrid';

interface StoreMarkerProps {
  onRecenter: () => void;
}

function StoreMarker({ onRecenter }: StoreMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={STORE_CONFIG.contact.coordinates}
        title={STORE_CONFIG.brand.name}
        onClick={handleMarkerClick}
      >
        <Pin
          background="#D96B27"
          borderColor="#1B5E3A"
          glyphColor="#ffffff"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#141914] font-sans leading-snug">
            <p className="font-bold text-sm text-[#141914]">
              {STORE_CONFIG.brand.name}
            </p>
            <p className="text-xs font-medium text-[#D96B27] mt-0.5">
              {STORE_CONFIG.brand.marathiName}
            </p>
            <p className="text-xs text-[#4A4F47] mt-1.5">
              {STORE_CONFIG.contact.address}
            </p>
            <p className="text-[11px] font-medium text-[#1B5E3A] mt-1">
              {STORE_CONFIG.contact.hours}
            </p>
            <div className="mt-2.5 pt-2 border-t border-black/10 flex flex-wrap items-center gap-3">
              <a
                href={STORE_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#D96B27] hover:underline"
              >
                <span>Directions</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={STORE_CONFIG.maps.streetViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B5E3A] hover:underline"
              >
                <Compass className="w-3 h-3" aria-hidden="true" />
                <span>Street View</span>
              </a>
              <button
                type="button"
                onClick={onRecenter}
                className="text-xs font-medium text-[#4A4F47] hover:text-[#141914] ml-auto cursor-pointer"
              >
                Recenter
              </button>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface InnerMapProps {
  mapTypeId: MapViewMode;
  onToggleMapType: () => void;
}

function InnerMap({ mapTypeId, onToggleMapType }: InnerMapProps) {
  const map = useMap();
  const status = useApiLoadingStatus();

  const handleRecenter = useCallback(() => {
    if (!map) return;
    map.panTo(STORE_CONFIG.contact.coordinates);
    map.setZoom(DEFAULT_ZOOM);
  }, [map]);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-[#1F261F] text-[#FAF8F4]">
        <MapPin className="w-7 h-7 text-[#D96B27]" aria-hidden="true" />
        <p className="font-bold text-base">
          Unable to load the interactive map right now
        </p>
        <p className="text-xs text-[#E0DDD3] max-w-md">
          Please check your connection or open {STORE_CONFIG.brand.name} directly in Google Maps.
        </p>
        <a
          href={STORE_CONFIG.maps.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D96B27] hover:bg-[#BE581A] text-white text-xs font-semibold transition-colors"
        >
          <span>Open in Google Maps</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        defaultCenter={STORE_CONFIG.contact.coordinates}
        defaultZoom={DEFAULT_ZOOM}
        mapId="DEMO_MAP_ID"
        mapTypeId={mapTypeId}
        gestureHandling="cooperative"
        streetViewControl
        fullscreenControl
        zoomControl
        mapTypeControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
      >
        <StoreMarker onRecenter={handleRecenter} />
      </GoogleMap>

      {/* Map / Satellite & Recenter controls placed clear of Google attribution */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleMapType}
          aria-label={mapTypeId === 'roadmap' ? 'Switch to satellite view' : 'Switch to map view'}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141914]/90 backdrop-blur-md border border-white/20 text-white text-xs font-semibold shadow-md hover:bg-[#141914] transition-colors cursor-pointer"
        >
          <Layers className="w-3.5 h-3.5 text-[#D96B27] shrink-0" aria-hidden="true" />
          <span>{mapTypeId === 'roadmap' ? 'Satellite' : 'Map View'}</span>
        </button>
        <button
          type="button"
          onClick={handleRecenter}
          aria-label={`Recenter map on ${STORE_CONFIG.brand.name}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141914]/90 backdrop-blur-md border border-white/20 text-white text-xs font-semibold shadow-md hover:bg-[#141914] transition-colors cursor-pointer"
        >
          <Crosshair className="w-3.5 h-3.5 text-[#8AD1A6] shrink-0" aria-hidden="true" />
          <span>Center Store</span>
        </button>
      </div>
    </div>
  );
}

export function StoreGoogleMap() {
  const [mapTypeId, setMapTypeId] = useState<MapViewMode>('roadmap');

  const handleToggleMapType = useCallback(() => {
    setMapTypeId((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'));
  }, []);

  if (!hasGoogleMapsApiKey) {
    return (
      <iframe
        title="Santaji chauk, Kanhan map location"
        src={STORE_CONFIG.maps.fallbackIframeUrl}
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="w-full h-full">
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="en" region="IN">
        <InnerMap mapTypeId={mapTypeId} onToggleMapType={handleToggleMapType} />
      </APIProvider>
    </div>
  );
}
