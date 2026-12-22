import staplesOfferPackImg from '../assets/images/staples_offer_pack_1797949403591.jpg';
import householdCarePackImg from '../assets/images/household_care_pack_1797949403934.jpg';

export type PhotoFilter = 'all' | 'exterior' | 'interior';

export interface StorePhoto {
  id: string;
  src: string;
  alt: string;
  thumbAlt: string;
  caption: string;
  tag: string;
  area: 'exterior' | 'interior';
}

export interface CategoryPack {
  id: string;
  title: string;
  discount: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

const PHOTO_EVENING_STOREFRONT = `${import.meta.env.BASE_URL}assets/aistudio/1_4662d536.jpg`;
const PHOTO_DAY_STOREFRONT = `${import.meta.env.BASE_URL}assets/aistudio/2_165c9c7f.jpg`;
const PHOTO_OILS_CLEANING = `${import.meta.env.BASE_URL}assets/aistudio/3_9b927d11.jpg`;
const PHOTO_SAUCES_HOMECARE = `${import.meta.env.BASE_URL}assets/aistudio/4_1079da22.jpg`;
const PHOTO_STAPLES_UTILITIES = `${import.meta.env.BASE_URL}assets/aistudio/5_2553fda3.jpg`;
const PHOTO_PULSES_GRAINS = `${import.meta.env.BASE_URL}assets/aistudio/6_35957dd6.jpg`;
const PHOTO_INTERIOR_OVERVIEW = `${import.meta.env.BASE_URL}assets/aistudio/7_65c00682.jpg`;

export const STORE_INFO = {
  name: 'Sainik Canteen',
  fullName: 'Sainik Canteen Kanhan',
  marathiName: 'सैनिक कॅन्टीन कन्हान',
  shortLocation: 'Santaji Chauk, Kanhan',
  address: 'Santaji Chauk, Kanhan, Kandri, Maharashtra 441401, India (Plus Code: 66PR+74)',
  shortAddress: 'Santaji Chauk, Kanhan, Kandri, Maharashtra 441401',
  coordinates: '21.2356° N · 79.2403° E',
  hoursDisplay: 'Open 10:00 AM – 9:00 PM',
  hoursRange: '10 AM – 9 PM',
  hoursShort: 'Opens 10:00 AM',
  phoneDisplay: '+91 75888 31848',
  phoneHref: 'tel:+917588831848',
  rating: '4.3',
  logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/images_130a3a17.png`,
  mapsUrl:
    'https://www.google.com/maps/place/Sainik+Canteen+Kanhan/@21.2368117,79.2338363,3300m/data=!3m1!1e3!4m6!3m5!1s0x3bd4cf3f221289c9:0x302ea6db9db1690f!8m2!3d21.235641!4d79.2402897!16s%2Fg%2F11p739gykx?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  streetViewUrl:
    'https://www.google.com/maps/place/Sainik+Canteen+Kanhan/@21.2357835,79.2405472,320a,75y,248.6h,90t/data=!3m7!1e1!3m5!1sSamdRR5ozO1Fo0cbkbRP2Q!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0%26panoid%3DSamdRR5ozO1Fo0cbkbRP2Q%26yaw%3D248.60094!7i16384!8i8192!4m9!3m8!1s0x3bd4cf3f221289c9:0x302ea6db9db1690f!8m2!3d21.235641!4d79.2402897!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11p739gykx?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
} as const;

export const STORE_PHOTOS: StorePhoto[] = [
  {
    id: 'daytime-storefront',
    src: PHOTO_DAY_STOREFRONT,
    alt: 'Sainik Canteen Kanhan main entrance and full storefront in daytime at Santaji Chauk',
    thumbAlt: 'Daytime storefront',
    caption: 'Main Entrance & Storefront (Daytime)',
    tag: 'Exterior',
    area: 'exterior',
  },
  {
    id: 'evening-storefront',
    src: PHOTO_EVENING_STOREFRONT,
    alt: 'Sainik Canteen Kanhan illuminated storefront and entrance in the evening',
    thumbAlt: 'Evening storefront',
    caption: 'Illuminated Storefront (Evening)',
    tag: 'Exterior',
    area: 'exterior',
  },
  {
    id: 'interior-overview',
    src: PHOTO_INTERIOR_OVERVIEW,
    alt: 'Wide indoor view of Sainik Canteen Kanhan showing spacious stocked shelves and marble floor',
    thumbAlt: 'Store overview',
    caption: 'Wide Store Interior & Stocked Shelves',
    tag: 'Inside Store',
    area: 'interior',
  },
  {
    id: 'pulses-grains',
    src: PHOTO_PULSES_GRAINS,
    alt: 'Pulses, chana dal, moong, rajma, and dry grain packs neatly arranged on red shelves',
    thumbAlt: 'Pulses & grains',
    caption: 'Pulses, Dal & Dry Grains Section',
    tag: 'Inside Store',
    area: 'interior',
  },
  {
    id: 'oils-cleaning',
    src: PHOTO_OILS_CLEANING,
    alt: 'Cooking oil bottles, Vim dishwash bars, Rin detergent packs, and dry fruits section',
    thumbAlt: 'Cooking oils & cleaning',
    caption: 'Cooking Oils, Cleaning & Dry Fruits',
    tag: 'Inside Store',
    area: 'interior',
  },
  {
    id: 'sauces-homecare',
    src: PHOTO_SAUCES_HOMECARE,
    alt: 'Nutella, Kissan ketchup, Knorr soups, cold drinks, Goodknight, and Godrej aer section',
    thumbAlt: 'Sauces & home care',
    caption: 'Sauces, Spreads & Air Care Section',
    tag: 'Inside Store',
    area: 'interior',
  },
  {
    id: 'staples-utilities',
    src: PHOTO_STAPLES_UTILITIES,
    alt: 'Daily grocery staples, MamyPoko diapers, brooms, buckets, and cookware essentials',
    thumbAlt: 'Staples & home utilities',
    caption: 'Daily Staples, Baby Care & Utilities',
    tag: 'Inside Store',
    area: 'interior',
  },
];

export const CATEGORY_PACKS: CategoryPack[] = [
  {
    id: 'staples',
    title: 'Kitchen Staples & Cooking Oils',
    discount: '10% – 35% off MRP',
    description:
      'Everyday pantry foundations stocked fresh for monthly family rations at reliable canteen rates.',
    highlights: ['Atta', 'Basmati Rice', 'Pulses', 'Mustard Oil', 'Cow Ghee', 'Spices & Tea'],
    image: staplesOfferPackImg,
    imageAlt: 'Kitchen staples, cooking oil, rice, and flour',
  },
  {
    id: 'homecare',
    title: 'Home Care & Daily Essentials',
    discount: '15% – 50% off MRP',
    description:
      'Household cleaners, personal care favorites, and durable home utility products below printed price.',
    highlights: ['Detergents', 'Soaps', 'Toothpaste', 'Kitchenware', 'Flasks', 'Travel Bags'],
    image: householdCarePackImg,
    imageAlt: 'Household cleaning and personal care essentials',
  },
];

export const AISLE_DEPARTMENTS = [
  'Atta & Grains',
  'Cooking Oils & Ghee',
  'Spices, Masala & Tea',
  'Pulses & Dry Staples',
  'Packaged Foods & Sauces',
  'Detergents & Cleaners',
  'Personal Care & Bath',
  'Kitchenware & Flasks',
];

export const LOCATION_IMAGE = {
  src: PHOTO_EVENING_STOREFRONT,
  alt: 'Sainik Canteen Kanhan illuminated storefront and entrance in the evening at Santaji Chauk',
};
