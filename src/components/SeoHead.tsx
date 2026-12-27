import { useEffect } from 'react';
import { STORE_CONFIG } from '../data/storeConfig';
import type { LivePlaceData } from '../hooks/useGoogleMapsPlace';

interface SeoHeadProps {
  livePlace: LivePlaceData;
}

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
}

/**
 * Keeps document <title>, OpenGraph/Twitter meta tags, geo tags, and GroceryStore JSON-LD
 * aligned with live Google Maps Place data during the active session (without caching).
 */
export function SeoHead({ livePlace }: SeoHeadProps) {
  useEffect(() => {
    const name = livePlace.displayName ?? STORE_CONFIG.brand.name;
    const address = livePlace.formattedAddress ?? STORE_CONFIG.contact.address;
    const phone = livePlace.phoneDisplay ?? STORE_CONFIG.contact.phoneDisplay;
    const hours = livePlace.hoursSummary ?? STORE_CONFIG.contact.hours;
    const mapsUrl = livePlace.googleMapsUri ?? STORE_CONFIG.maps.directionsUrl;
    const coords = livePlace.coordinates ?? STORE_CONFIG.contact.coordinates;

    const title = `${name} – Grocery Store at Santaji Chauk`;
    const description = `Visit ${name} at ${address} for oils, dals, spices & daily essentials. In-store only. ${hours}.`;

    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', `${description} In-store shopping only.`);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);
    setMetaContent('meta[name="geo.position"]', `${coords.lat};${coords.lng}`);
    setMetaContent('meta[name="ICBM"]', `${coords.lat}, ${coords.lng}`);

    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl && window.location.origin.startsWith('http')) {
      const dynamicUrl = window.location.origin + window.location.pathname;
      if (dynamicUrl.includes('workers.dev') || dynamicUrl.includes('github.io')) {
        canonicalEl.setAttribute('href', dynamicUrl);
        setMetaContent('meta[property="og:url"]', dynamicUrl);
      }
    }

    const scriptEl = document.getElementById('store-jsonld');
    if (scriptEl) {
      const jsonLd: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'GroceryStore',
        name,
        alternateName: STORE_CONFIG.brand.marathiName,
        description: `Veteran-led walk-in grocery store at ${address} stocking cooking oils, dals, pulses, spices, and daily household essentials. In-store shopping only. Closed on Thursday.`,
        url: 'https://sainik-cateen.kanhan.workers.dev/',
        telephone: phone,
        image: 'https://sainik-cateen.kanhan.workers.dev/assets/aistudio/2_165c9c7f.jpg',
        hasMap: mapsUrl,
        sameAs: [mapsUrl],
        address: {
          '@type': 'PostalAddress',
          streetAddress: address,
          addressLocality: 'Kanhan, Kandri',
          addressRegion: 'Maharashtra',
          postalCode: '441401',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: coords.lat,
          longitude: coords.lng,
        },
        openingHours: ['Mo-We 10:00-21:00', 'Fr-Su 10:00-21:00'],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Friday', 'Saturday', 'Sunday'],
            opens: '10:00',
            closes: '21:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Thursday',
            opens: '00:00',
            closes: '00:00',
          },
        ],
      };

      if (livePlace.rating !== null && livePlace.userRatingCount !== null) {
        jsonLd.aggregateRating = {
          '@type': 'AggregateRating',
          ratingValue: Number(livePlace.rating.toFixed(1)),
          reviewCount: livePlace.userRatingCount,
        };
      }

      scriptEl.textContent = JSON.stringify(jsonLd);
    }
  }, [livePlace]);

  return null;
}
