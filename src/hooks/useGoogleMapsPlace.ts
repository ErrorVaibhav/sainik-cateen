import { useState, useCallback, useRef, useEffect } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { STORE_CONFIG, type GalleryPhoto } from '../data/storeConfig';

export type GoogleSyncStatus = 'idle' | 'loading' | 'synced' | 'empty' | 'error';

export interface LiveReview {
  id: string;
  authorName: string;
  authorUri: string | null;
  authorPhotoUri: string | null;
  rating: number;
  text: string;
  relativeTime: string | null;
  publishTimeMs: number;
}

export interface LivePlaceData {
  placeId: string | null;
  displayName: string | null;
  formattedAddress: string | null;
  phoneDisplay: string | null;
  phoneHref: string | null;
  coordinates: { lat: number; lng: number } | null;
  googleMapsUri: string | null;
  hoursSummary: string | null;
  weekdayDescriptions: string[];
  rating: number | null;
  userRatingCount: number | null;
  reviews: LiveReview[];
  photos: GalleryPhoto[];
}

export interface GoogleMapsPlaceSyncState {
  data: LivePlaceData;
  status: GoogleSyncStatus;
  errorMessage: string | null;
  hasLibrary: boolean;
  lastSyncedAt: number | null;
  syncNow: () => Promise<void>;
}

export const EMPTY_LIVE_PLACE_DATA: LivePlaceData = {
  placeId: null,
  displayName: null,
  formattedAddress: null,
  phoneDisplay: null,
  phoneHref: null,
  coordinates: null,
  googleMapsUri: null,
  hoursSummary: null,
  weekdayDescriptions: [],
  rating: null,
  userRatingCount: null,
  reviews: [],
  photos: [],
};

interface PlacesAuthorAttributionLike {
  displayName?: string | null;
  uri?: string | null;
  photoURI?: string | null;
}

interface PlacesPhotoLike {
  widthPx?: number | null;
  heightPx?: number | null;
  authorAttributions?: PlacesAuthorAttributionLike[] | null;
  googleMapsURI?: string | null;
  flagContentURI?: string | null;
  getURI: (options?: { maxWidth?: number; maxHeight?: number }) => string;
}

interface PlacesReviewLike {
  rating?: number | null;
  text?: string | null;
  publishTime?: Date | string | null;
  relativePublishTimeDescription?: string | null;
  authorAttribution?: PlacesAuthorAttributionLike | null;
  googleMapsURI?: string | null;
}

interface PlacesOpeningHoursLike {
  weekdayDescriptions?: string[] | null;
}

interface PlacesLocationLike {
  lat: number | (() => number);
  lng: number | (() => number);
}

interface PlacesEntityLike {
  id?: string | null;
  displayName?: string | null;
  formattedAddress?: string | null;
  nationalPhoneNumber?: string | null;
  internationalPhoneNumber?: string | null;
  regularOpeningHours?: PlacesOpeningHoursLike | null;
  location?: PlacesLocationLike | null;
  googleMapsURI?: string | null;
  rating?: number | null;
  userRatingCount?: number | null;
  reviews?: PlacesReviewLike[] | null;
  photos?: PlacesPhotoLike[] | null;
  fetchFields: (options: { fields: string[] }) => Promise<unknown>;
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

function toPhoneHref(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : null;
}

function extractCoordinates(loc: PlacesLocationLike | null | undefined): { lat: number; lng: number } | null {
  if (!loc) return null;
  const lat = typeof loc.lat === 'function' ? loc.lat() : loc.lat;
  const lng = typeof loc.lng === 'function' ? loc.lng() : loc.lng;
  if (typeof lat === 'number' && typeof lng === 'number' && Number.isFinite(lat) && Number.isFinite(lng)) {
    return { lat, lng };
  }
  return null;
}

/**
 * Turns Google's weekdayDescriptions (e.g. ["Monday: 10:00 AM – 9:00 PM", ...])
 * into a concise single-line summary when days share the same schedule.
 */
function buildHoursSummary(descriptions: string[]): string | null {
  if (descriptions.length === 0) return null;

  const entries = descriptions.map((line) => {
    const colonIdx = line.indexOf(':');
    const day = colonIdx >= 0 ? line.slice(0, colonIdx).trim() : '';
    const value = colonIdx >= 0 ? line.slice(colonIdx + 1).trim() : line.trim();
    return { day, value };
  });

  if (entries.length === 7 && entries.every((e) => e.value === entries[0].value)) {
    const first = entries[0].value;
    if (/closed/i.test(first)) return first;
    if (/open 24 hours/i.test(first)) return 'Open 24 hours (Monday – Sunday)';
    return `Open Monday – Sunday: ${first}`;
  }

  // Handle common case: 6 days share the same hours and 1 day is Closed (e.g. Thursday)
  const closedDays = entries.filter((e) => /^closed$/i.test(e.value));
  const openDays = entries.filter((e) => !/^closed$/i.test(e.value));
  if (
    entries.length === 7 &&
    closedDays.length === 1 &&
    openDays.length === 6 &&
    openDays.every((e) => e.value === openDays[0].value)
  ) {
    const closedDay = closedDays[0].day;
    const hoursRange = openDays[0].value;
    if (closedDay.toLowerCase() === 'thursday') {
      return `Mon–Wed, Fri–Sun: ${hoursRange} (Closed on Thursday)`;
    }
    return `Open ${hoursRange} (Closed on ${closedDay})`;
  }

  // Fallback to today's description
  const todayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayName = todayNames[new Date().getDay()];
  const todayLine = descriptions.find((line) => line.startsWith(todayName));
  return todayLine ?? descriptions[0];
}

const FETCH_FIELDS = [
  'id',
  'displayName',
  'formattedAddress',
  'nationalPhoneNumber',
  'internationalPhoneNumber',
  'regularOpeningHours',
  'location',
  'googleMapsURI',
  'rating',
  'userRatingCount',
  'reviews',
  'photos',
];

/**
 * Single live Places API (New) sync hook for Sainik Canteen Kanhan.
 * Updates store details (name, address, phone, hours, map pin, link), gallery photos,
 * rating, and top customer reviews in one request without caching Place content.
 */
export function useGoogleMapsPlace(): GoogleMapsPlaceSyncState {
  const placesLib = useMapsLibrary('places');
  const [data, setData] = useState<LivePlaceData>(EMPTY_LIVE_PLACE_DATA);
  const [status, setStatus] = useState<GoogleSyncStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const inFlightRef = useRef(false);
  const initialTriggeredRef = useRef(false);
  const lastSyncedRef = useRef<number | null>(null);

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
        await placeById.fetchFields({ fields: FETCH_FIELDS });
        targetPlace = placeById;
      } else {
        const result = (await Place.searchByText({
          textQuery: `${STORE_CONFIG.brand.name}, Santaji chauk, Kanhan, Maharashtra 441401`,
          fields: FETCH_FIELDS,
          locationBias: STORE_CONFIG.contact.coordinates,
          language: 'en',
          region: 'IN',
          maxResultCount: 1,
        })) as unknown as { places?: PlacesEntityLike[] };
        targetPlace = result.places?.[0] ?? null;

        // Fetch full details if Text Search omitted reviews/photos/phone/hours
        if (
          targetPlace &&
          (!targetPlace.reviews?.length ||
            !targetPlace.photos?.length ||
            !targetPlace.regularOpeningHours)
        ) {
          await targetPlace.fetchFields({ fields: FETCH_FIELDS });
        }
      }

      if (!targetPlace) {
        setData(EMPTY_LIVE_PLACE_DATA);
        setStatus('empty');
        setErrorMessage('Could not find the Google Maps listing right now.');
        return;
      }

      const listingUri = targetPlace.googleMapsURI ?? null;
      const displayName = targetPlace.displayName?.trim() || null;
      const formattedAddress = targetPlace.formattedAddress?.trim() || null;
      const rawPhone =
        targetPlace.nationalPhoneNumber?.trim() ||
        targetPlace.internationalPhoneNumber?.trim() ||
        null;
      const weekdayDescriptions = (targetPlace.regularOpeningHours?.weekdayDescriptions ?? [])
        .map((line) => line.trim())
        .filter(Boolean);
      const coordinates = extractCoordinates(targetPlace.location);
      const rating = typeof targetPlace.rating === 'number' ? targetPlace.rating : null;
      const userRatingCount =
        typeof targetPlace.userRatingCount === 'number' ? targetPlace.userRatingCount : null;

      // Keep only 4★ and 5★ reviews, sorted latest-first by publishTime
      const excludedReviewIndices = new Set(STORE_CONFIG.maps.excludedReviewIndices);
      const rawReviews: PlacesReviewLike[] = targetPlace.reviews ?? [];
      const reviews: LiveReview[] = rawReviews
        .map((review, index): LiveReview => {
          const authorName = review.authorAttribution?.displayName?.trim() || 'Google Maps reviewer';
          const rawTime = review.publishTime;
          const parsedMs =
            rawTime instanceof Date
              ? rawTime.getTime()
              : typeof rawTime === 'string'
                ? Date.parse(rawTime)
                : 0;
          const publishTimeMs = Number.isFinite(parsedMs) ? parsedMs : 0;

          return {
            id: `gmaps-review-${index}-${authorName}`,
            authorName,
            authorUri: review.authorAttribution?.uri ?? null,
            authorPhotoUri: review.authorAttribution?.photoURI ?? null,
            rating: typeof review.rating === 'number' ? review.rating : 0,
            text: (review.text ?? '').trim(),
            relativeTime: review.relativePublishTimeDescription?.trim() || null,
            publishTimeMs,
          };
        })
        .filter((review) => review.rating >= 4 && review.rating <= 5)
        .sort((a, b) => {
          if (b.publishTimeMs !== a.publishTimeMs) return b.publishTimeMs - a.publishTimeMs;
          if (Boolean(b.text) !== Boolean(a.text)) return b.text ? 1 : -1;
          return b.rating - a.rating;
        })
        .filter((_, displayIndex) => !excludedReviewIndices.has(displayIndex));

      // Map photos respecting owner's excluded indices & mandatory author attributions
      const excludedIndices = new Set(STORE_CONFIG.maps.excludedPhotoIndices);
      const rawPhotos: PlacesPhotoLike[] = targetPlace.photos ?? [];
      const filteredPhotos = rawPhotos
        .slice(0, 10)
        .filter((_, originalIndex) => !excludedIndices.has(originalIndex));

      const photos: GalleryPhoto[] = filteredPhotos.map((photo, index) => {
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
          caption: `${displayName ?? STORE_CONFIG.brand.name} — Google Maps Photo ${index + 1}`,
          description:
            authorAttributions.length > 0
              ? `Synced live from Google Maps · Photo by ${authorAttributions.map((a) => a.displayName).join(', ')}`
              : 'Synced live from Google Maps listing.',
          src: photo.getURI({ maxWidth: 1600, maxHeight: 1200 }),
          alt: `${displayName ?? STORE_CONFIG.brand.name} photo ${index + 1} from Google Maps`,
          source: 'google_maps',
          authorAttributions,
          googleMapsURI: photo.googleMapsURI ?? listingUri,
          flagContentURI: photo.flagContentURI ?? null,
        };
      });

      setData({
        placeId: targetPlace.id ?? null,
        displayName,
        formattedAddress,
        phoneDisplay: rawPhone,
        phoneHref: toPhoneHref(targetPlace.internationalPhoneNumber || rawPhone),
        coordinates,
        googleMapsUri: listingUri,
        hoursSummary: buildHoursSummary(weekdayDescriptions),
        weekdayDescriptions,
        rating,
        userRatingCount,
        reviews,
        photos,
      });
      const syncedTime = Date.now();
      lastSyncedRef.current = syncedTime;
      setLastSyncedAt(syncedTime);
      setStatus('synced');
    } catch (err) {
      if (isQuotaError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        setErrorMessage('Google Maps sync temporarily reached its usage limit.');
      } else {
        setErrorMessage('Unable to sync latest details from Google Maps right now.');
      }
      setStatus('error');
    } finally {
      inFlightRef.current = false;
    }
  }, [placesLib]);

  // Automatically sync once on mount, every 10 min while visible, and when returning to the tab
  useEffect(() => {
    if (!placesLib) return;

    if (!initialTriggeredRef.current) {
      initialTriggeredRef.current = true;
      void syncNow();
    }

    const AUTO_REFRESH_INTERVAL_MS = 10 * 60 * 1000;
    const FOCUS_STALE_MS = 5 * 60 * 1000;

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void syncNow();
      }
    }, AUTO_REFRESH_INTERVAL_MS);

    const handleVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return;
      const elapsed = lastSyncedRef.current ? Date.now() - lastSyncedRef.current : Infinity;
      if (elapsed >= FOCUS_STALE_MS) {
        void syncNow();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [placesLib, syncNow]);

  return {
    data,
    status,
    errorMessage,
    hasLibrary: Boolean(placesLib),
    lastSyncedAt,
    syncNow,
  };
}
