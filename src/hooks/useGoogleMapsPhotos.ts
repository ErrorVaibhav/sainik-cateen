import { useState, useCallback, useRef } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { STORE_CONFIG, type GalleryPhoto } from '../data/storeConfig';

export type GooglePhotosStatus = 'idle' | 'loading' | 'synced' | 'empty' | 'error';

interface UseGoogleMapsPhotosResult {
  photos: GalleryPhoto[];
  status: GooglePhotosStatus;
  placeMapsUri: string | null;
  errorMessage: string | null;
  syncNow: () => Promise<void>;
  hasLibrary: boolean;
}

function isQuotaError(err: unknown): boolean {
  const msg = String(err ?? '').toUpperCase();
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('OVERQUOTA') ||
    msg.includes('QUOTA') ||
    msg.includes('429')
  );
}

interface PlacesAuthorAttributionLike {
  displayName?: string | null;
  uri?: string | null;
}

interface PlacesPhotoLike {
  widthPx?: number | null;
  heightPx?: number | null;
  authorAttributions?: PlacesAuthorAttributionLike[] | null;
  googleMapsURI?: string | null;
  flagContentURI?: string | null;
  getURI: (options?: { maxWidth?: number; maxHeight?: number }) => string;
}

interface PlacesEntityLike {
  displayName?: string | null;
  photos?: PlacesPhotoLike[] | null;
  googleMapsURI?: string | null;
  fetchFields: (options: { fields: string[] }) => Promise<unknown>;
}

/**
 * Fetches live Place photos for Sainik Canteen Kanhan using Places API (New)
 * via @vis.gl/react-google-maps `useMapsLibrary('places')`.
 *
 * Terms of Service compliance:
 * - Never caches photo URIs or photo metadata in localStorage/sessionStorage.
 * - Preserves authorAttributions, googleMapsURI, and flagContentURI for display.
 */
export function useGoogleMapsPhotos(): UseGoogleMapsPhotosResult {
  const placesLib = useMapsLibrary('places');
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [status, setStatus] = useState<GooglePhotosStatus>('idle');
  const [placeMapsUri, setPlaceMapsUri] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inFlightRef = useRef(false);

  const syncNow = useCallback(async () => {
    if (!placesLib || inFlightRef.current) return;

    inFlightRef.current = true;
    setStatus('loading');
    setErrorMessage(null);

    try {
      const { Place } = placesLib;
      let targetPlace: PlacesEntityLike | null = null;

      const configuredPlaceId = STORE_CONFIG.maps.placeId.trim();
      if (configuredPlaceId) {
        const placeById = new Place({ id: configuredPlaceId }) as unknown as PlacesEntityLike;
        await placeById.fetchFields({
          fields: ['displayName', 'photos', 'googleMapsURI'],
        });
        targetPlace = placeById;
      } else {
        const result = (await Place.searchByText({
          textQuery: `${STORE_CONFIG.brand.name}, Santaji chauk, Kanhan, Maharashtra 441401`,
          fields: ['id', 'displayName', 'photos', 'googleMapsURI'],
          locationBias: STORE_CONFIG.contact.coordinates,
          language: 'en',
          region: 'IN',
          maxResultCount: 1,
        })) as unknown as { places?: PlacesEntityLike[] };
        targetPlace = result.places?.[0] ?? null;

        // If Text Search didn't populate photos directly, fetch full Place Details
        if (targetPlace && (!targetPlace.photos || targetPlace.photos.length === 0)) {
          await targetPlace.fetchFields({
            fields: ['displayName', 'photos', 'googleMapsURI'],
          });
        }
      }

      if (!targetPlace) {
        setPhotos([]);
        setStatus('empty');
        setErrorMessage('Could not find the Google Maps listing right now.');
        return;
      }

      const listingUri = targetPlace.googleMapsURI ?? null;
      setPlaceMapsUri(listingUri);

      const rawPhotos: PlacesPhotoLike[] = targetPlace.photos ?? [];
      if (rawPhotos.length === 0) {
        setPhotos([]);
        setStatus('empty');
        return;
      }

      const excludedIndices = new Set(STORE_CONFIG.maps.excludedPhotoIndices);
      const filteredPhotos = rawPhotos
        .slice(0, 10)
        .filter((_, originalIndex) => !excludedIndices.has(originalIndex));

      const mappedPhotos: GalleryPhoto[] = filteredPhotos.map((photo, index) => {
        const authorAttributions = (photo.authorAttributions ?? [])
          .filter((attr): attr is { displayName: string; uri?: string | null } =>
            Boolean(attr.displayName)
          )
          .map((attr) => ({
            displayName: attr.displayName,
            uri: attr.uri ?? null,
          }));

        return {
          id: `gmaps-photo-${index}-${photo.widthPx ?? 0}x${photo.heightPx ?? 0}`,
          slotLabel: 'Google Maps',
          category: 'google_maps',
          caption: `${targetPlace?.displayName ?? STORE_CONFIG.brand.name} — Google Maps Photo ${index + 1}`,
          description:
            authorAttributions.length > 0
              ? `Synced live from Google Maps · Photo by ${authorAttributions.map((a) => a.displayName).join(', ')}`
              : 'Synced live from Google Maps listing.',
          src: photo.getURI({ maxWidth: 1600, maxHeight: 1200 }),
          alt: `${STORE_CONFIG.brand.name} photo ${index + 1} from Google Maps`,
          source: 'google_maps',
          authorAttributions,
          googleMapsURI: photo.googleMapsURI ?? listingUri,
          flagContentURI: photo.flagContentURI ?? null,
        };
      });

      setPhotos(mappedPhotos);
      setStatus('synced');
    } catch (err) {
      if (isQuotaError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        setErrorMessage('Google Maps photo sync temporarily reached its usage limit.');
      } else {
        setErrorMessage('Unable to sync photos from Google Maps right now.');
      }
      setStatus('error');
    } finally {
      inFlightRef.current = false;
    }
  }, [placesLib]);

  return {
    photos,
    status,
    placeMapsUri,
    errorMessage,
    syncNow,
    hasLibrary: Boolean(placesLib),
  };
}
