/**
 * Centralized configuration for Sainik Canteen Kanhan.
 * Edit store details, photo paths, category copy, and Google Maps embed URL here.
 *
 * Asset path notes:
 * - Files in `public/assets/...` use `${import.meta.env.BASE_URL}` so they work
 *   on root domains (Cloudflare Workers) and subpaths (GitHub Pages `/sainik-cateen/`).
 */

const base = import.meta.env.BASE_URL;

export interface StoreCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
  icon: 'oil' | 'grain' | 'spice' | 'home';
}

export type PhotoCategory = 'storefront' | 'interior' | 'shelves' | 'google_maps';

export interface PhotoAuthorAttribution {
  displayName: string;
  uri?: string | null;
}

export interface GalleryPhoto {
  id: string;
  slotLabel: string;
  category?: PhotoCategory;
  caption: string;
  description: string;
  src: string;
  alt: string;
  source?: 'store' | 'google_maps';
  authorAttributions?: PhotoAuthorAttribution[];
  googleMapsURI?: string | null;
  flagContentURI?: string | null;
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'aisles' | 'quality';
}

export const STORE_CONFIG = {
  brand: {
    name: 'Sainik Canteen Kanhan',
    shortName: 'Sainik Canteen',
    marathiName: 'सैनिक कॅन्टीन कन्हान',
    emblemSrc: `${base}assets/aistudio/Gemini_Generated_Image_9ad572c6012647fd_fa0d6ad4.png`,
    emblemAlt: 'Sainik Canteen — Salute to Our Soldiers logo',
    tagline: 'In-Store Shopping Only • Walk-Ins Welcome',
  },

  nav: [
    { label: 'What We Stock', href: '#what-we-stock' },
    { label: 'Inside the Store', href: '#inside-the-store' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Visit Us', href: '#visit-us' },
  ],

  hero: {
    badge: 'In-Store Shopping Only • Walk-Ins Welcome',
    headline: 'Trusted Daily Essentials. Honest Canteen Value.',
    subheading:
      'Veteran-led neighborhood store serving families in Kanhan and Kandri with clean, organized aisles and dependable everyday staples.',
    primaryCtaLabel: 'Get Directions on Google Maps',
    secondaryCtaLabel: 'Call 075888 31848',
    // Swap this path to replace the main hero storefront photo
    image: `${base}assets/aistudio/2_165c9c7f.jpg`,
    imageAlt: 'Sainik Canteen Kanhan main entrance and storefront at Santaji chauk in daytime',
  },

  contact: {
    address: 'Santaji chauk, Kanhan, Kandri, Maharashtra 441401',
    plusCode: '66PR+74',
    phoneDisplay: '075888 31848',
    phoneHref: 'tel:07588831848',
    hours: 'Mon–Wed, Fri–Sun: 10:00 AM – 9:00 PM (Closed on Thursday)',
    coordinates: {
      lat: 21.235641,
      lng: 79.2402897,
    },
    coordinatesLabel: '21.2356° N · 79.2403° E',
  },

  maps: {
    // External link for "Directions" & "Open Directions in Google Maps" buttons
    directionsUrl:
      'https://www.google.com/maps/place/Sainik+Canteen+Kanhan/@21.2368117,79.2338363,3300m/data=!3m1!1e3!4m6!3m5!1s0x3bd4cf3f221289c9:0x302ea6db9db1690f!8m2!3d21.235641!4d79.2402897!16s%2Fg%2F11p739gykx?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
    streetViewUrl:
      'https://www.google.com/maps/place/Sainik+Canteen+Kanhan/@21.2357835,79.2405472,320a,75y,248.6h,90t/data=!3m7!1e1!3m5!1sSamdRR5ozO1Fo0cbkbRP2Q!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0%26panoid%3DSamdRR5ozO1Fo0cbkbRP2Q%26yaw%3D248.60094!7i16384!8i8192!4m9!3m8!1s0x3bd4cf3f221289c9:0x302ea6db9db1690f!8m2!3d21.235641!4d79.2402897!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11p739gykx?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',

    /**
     * TODO: Swap in the exact Google Maps Share -> Embed a map iframe URL for Sainik Canteen Kanhan
     * (to ensure the pin points strictly to Sainik Canteen Kanhan vs. nearby listings at Santaji chauk).
     * Example:
     *   embedIframeUrl: 'https://www.google.com/maps/embed?pb=...',
     *
     * Leave empty ('') to use the built-in interactive Google Maps JS view (when VITE_GOOGLE_MAPS_API_KEY
     * is configured) or the Santaji chauk embedded iframe fallback for static hosting.
     */
    embedIframeUrl: '',
    // Optional: set the exact Google Maps Place ID for faster, direct photo syncing
    // Leave empty ('') to look up "Sainik Canteen Kanhan" automatically via Places API (New).
    placeId: '',
    // 0-based indices of synced Google Maps photos to exclude from the gallery (#4, #7, #10).
    excludedPhotoIndices: [3, 6, 9] as readonly number[],
    // 0-based indices of displayed 4–5★ reviews to hide (after newest-first sorting; #3).
    excludedReviewIndices: [2] as readonly number[],

    // Static iframe fallback centered precisely on Santaji chauk, Kanhan coordinates
    fallbackIframeUrl:
      'https://maps.google.com/maps?q=21.235641,79.2402897&z=17&output=embed',
  },

  brandsHeading: 'Trusted Brands Stocked In-Store',
  brands: ["King's Oil", 'Fortune', 'Tata Sampann', 'MDH', 'Aashirvaad'],

  categories: [
    {
      id: 'oils-ghee',
      title: 'Cooking Oils & Ghee',
      subtitle: 'Kitchen Foundation',
      description: "King's Oil, Soyabean Oil, mustard oil, and pure ghee.",
      items: ["King's Oil", 'Soyabean Oil', 'Mustard Oil', 'Pure Ghee'],
      image: `${base}assets/aistudio/3_9b927d11.jpg`,
      imageAlt: 'Cooking oils and household aisle inside Sainik Canteen Kanhan',
      icon: 'oil',
    },
    {
      id: 'dals-pulses-grains',
      title: 'Dals, Pulses & Grains',
      subtitle: 'Monthly Staples',
      description: 'Unpolished toor, moong, chana dal, rice, and daily atta.',
      items: ['Unpolished Toor', 'Moong Dal', 'Chana Dal', 'Rice & Atta'],
      image: `${base}assets/aistudio/6_35957dd6.jpg`,
      imageAlt: 'Neatly packed dals, pulses, and dry grain shelves at Sainik Canteen Kanhan',
      icon: 'grain',
    },
    {
      id: 'spices-masalas',
      title: 'Spices & Masalas',
      subtitle: 'Everyday Flavour',
      description: 'Blended masalas, whole spices, turmeric, and kitchen staples.',
      items: ['Blended Masalas', 'Whole Spices', 'Turmeric', 'Kitchen Staples'],
      image: `${base}assets/aistudio/4_1079da22.jpg`,
      imageAlt: 'Packaged foods, sauces, spices, and pantry shelves at Sainik Canteen Kanhan',
      icon: 'spice',
    },
    {
      id: 'daily-household',
      title: 'Daily Household Needs',
      subtitle: 'Family Essentials',
      description: 'Soaps, detergents, tea, snacks, and family essentials.',
      items: ['Soaps', 'Detergents', 'Tea & Snacks', 'Family Essentials'],
      image: `${base}assets/aistudio/5_2553fda3.jpg`,
      imageAlt: 'Household care, cleaning utilities, and daily family essentials shelves',
      icon: 'home',
    },
  ] as StoreCategory[],

  /**
   * Replace any `src` below with updated interior, shelf, or billing counter photos.
   * Slot 1 spans wide on desktop; Slots 2 & 3 sit side-by-side underneath.
   */
  interiorGallery: [
    {
      id: 'store-interior',
      slotLabel: 'Interior View',
      category: 'interior',
      caption: 'Bright & Spacious Shopping Aisles',
      description: 'Well-lit, wide walkways stocked with everyday groceries and monthly rations.',
      src: `${base}assets/aistudio/7_65c00682.jpg`,
      alt: 'Wide view inside Sainik Canteen Kanhan showing clean aisles and stocked shelves',
      source: 'store',
    },
    {
      id: 'organized-shelves',
      slotLabel: 'Shelf Display',
      category: 'shelves',
      caption: 'Cleanly Arranged Pulses & Grains',
      description: 'Freshly packed dals, pulses, and staples sorted clearly for easy walk-in browsing.',
      src: `${base}assets/aistudio/6_35957dd6.jpg`,
      alt: 'Organized shelves stocked with pulses and dry grains',
      source: 'store',
    },
    {
      id: 'entrance-counter',
      slotLabel: 'Storefront & Entry',
      category: 'storefront',
      caption: 'Welcoming Main Entrance at Santaji chauk',
      description:
        'Easy roadside access with quick in-store billing — replace this slot anytime with a billing counter photo.',
      src: `${base}assets/aistudio/1_4662d536.jpg`,
      alt: 'Sainik Canteen Kanhan evening storefront and entrance area',
      source: 'store',
    },
  ] as GalleryPhoto[],

  /**
   * Complete collection of uploaded store photos shown in the Canteen Gallery.
   * Add or swap photos here to update the full gallery across all devices.
   */
  allPhotos: [
    {
      id: 'gallery-day-storefront',
      slotLabel: 'Storefront',
      category: 'storefront',
      caption: 'Main Entrance & Storefront (Daytime)',
      description: 'Full roadside frontage of Sainik Canteen Kanhan at Santaji chauk.',
      src: `${base}assets/aistudio/2_165c9c7f.jpg`,
      alt: 'Sainik Canteen Kanhan daytime storefront and signage',
      source: 'store',
    },
    {
      id: 'gallery-evening-storefront',
      slotLabel: 'Storefront',
      category: 'storefront',
      caption: 'Evening Storefront & Lit Signage',
      description: 'Brightly lit entrance open every evening until 9:00 PM.',
      src: `${base}assets/aistudio/1_4662d536.jpg`,
      alt: 'Sainik Canteen Kanhan evening storefront with illuminated signage',
      source: 'store',
    },
    {
      id: 'gallery-interior-wide',
      slotLabel: 'Interior',
      category: 'interior',
      caption: 'Full Store Interior & Aisles',
      description: 'Clean, organized shopping floor with clear sightlines across categories.',
      src: `${base}assets/aistudio/7_65c00682.jpg`,
      alt: 'Wide interior photo of Sainik Canteen Kanhan shopping aisles',
      source: 'store',
    },
    {
      id: 'gallery-dals-grains',
      slotLabel: 'Shelves',
      category: 'shelves',
      caption: 'Pulses, Dals & Dry Grains',
      description: 'Daily staples neatly sorted for quick in-store selection.',
      src: `${base}assets/aistudio/6_35957dd6.jpg`,
      alt: 'Shelves stocked with dals, pulses, and dry grains',
      source: 'store',
    },
    {
      id: 'gallery-oils-aisle',
      slotLabel: 'Shelves',
      category: 'shelves',
      caption: 'Cooking Oils, Dry Fruits & Home Care',
      description: 'Dedicated aisle for cooking oils, household cleaners, and pantry staples.',
      src: `${base}assets/aistudio/3_9b927d11.jpg`,
      alt: 'Cooking oils, cleaning items, and dry fruits aisle inside the canteen',
      source: 'store',
    },
    {
      id: 'gallery-spices-pantry',
      slotLabel: 'Shelves',
      category: 'shelves',
      caption: 'Spices, Sauces & Pantry Essentials',
      description: 'Packaged foods, condiments, masalas, and everyday kitchen needs.',
      src: `${base}assets/aistudio/4_1079da22.jpg`,
      alt: 'Sauces, spreads, spices, and pantry shelves at Sainik Canteen Kanhan',
      source: 'store',
    },
    {
      id: 'gallery-household-aisle',
      slotLabel: 'Shelves',
      category: 'shelves',
      caption: 'Daily Household & Family Needs',
      description: 'Soaps, detergents, baby care, snacks, and everyday utilities.',
      src: `${base}assets/aistudio/5_2553fda3.jpg`,
      alt: 'Household care, daily utilities, and family essentials shelves',
      source: 'store',
    },
  ] as GalleryPhoto[],

  /**
   * Optional static fallback reviews (only used when live Google Maps sync is unavailable).
   * Paste genuine 4–5 star customer reviews here so visitors can read them directly on the website
   * even on static builds without VITE_GOOGLE_MAPS_API_KEY.
   * Example entry:
   *   { authorName: 'Reviewer Name', rating: 5, text: 'Great clean store.', relativeTime: '2 weeks ago' }
   */
  featuredReviews: [] as readonly {
    authorName: string;
    rating: number;
    text: string;
    relativeTime?: string;
    authorUri?: string;
  }[],

  trustPillars: [
    {
      id: 'discipline',
      title: 'Ex-Army Discipline & Honesty',
      description: 'Run with veteran values — straightforward pricing, transparency, and respect for every customer.',
      icon: 'shield',
    },
    {
      id: 'aisles',
      title: 'Clean & Organized Aisles',
      description: 'Well-lit shelves sorted by daily category so families find monthly staples without hassle.',
      icon: 'aisles',
    },
    {
      id: 'quality',
      title: 'Quality Stock Daily',
      description: 'Trusted national brands and fresh grocery staples replenished regularly for walk-in shoppers.',
      icon: 'quality',
    },
  ] as TrustPillar[],
} as const;
