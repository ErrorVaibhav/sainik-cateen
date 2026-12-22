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
    id: 'entry-1',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDQHT6et33zke1okVvlK_gtAyO4bOdpeeb2MY-bu2d-xUVZS29RO37aJ8TORBfigxvX9utCS0yepaH7InrRkr-kZXSBeUwLLWYWqwmPRARFgAby1uc79B1OoA3Gsk3zYnL7zZFxCpU9sLpsLl7LTXr8RqyMv4J-RiGgJafgTMBfH5tyLifOlSlCGZnbDo8ABMY1r8Qu8ozEshr9T8uRwPb1YNylJa8fj8D-u1_oMq6WjFA',
    alt: 'Sainik Canteen Kanhan main entrance at Santaji Chauk',
    thumbAlt: 'Storefront daytime',
    caption: 'Main Entrance & Storefront (Daytime)',
    tag: 'Exterior',
    area: 'exterior',
  },
  {
    id: 'entry-2',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAj3rS9wRHn64ERtIJnLvmjvND4qkPxIik_O9jSx7hgfgVAq6v85e79jydRSs8ecaNNVU25SXWQ1i7X6_Rjp_Oi4US0CMFTYXMnSqy3DNssBAvhOjmOut9tRr-lMjqz5Af6Hldw4-1RCPa9ieeyRV80U8VeMdPabLpRPoNYBAkSzWHRt1iPsOtS1o52DLOykLiemGX2b97yZ8G0lwbu5eQfXe3Q21BG1p-Dh14Lc4wH2w',
    alt: 'Sainik Canteen Kanhan shop opening and entrance at Santaji Chauk',
    thumbAlt: 'Storefront evening',
    caption: 'Storefront & Glass Entrance (Evening)',
    tag: 'Exterior',
    area: 'exterior',
  },
  {
    id: 'indoor-1',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCFPnk1l2jTP7Ht3Mue4Kz-OgrkVYoxGCBm2zUaBGRaYTniP4Pmu2OOsyrnJ0b9ZchYU4d1BPddtGGsWaaN-DK1jIpIjVgL8WeIrhH9lwYd4JGAm11FxLWn0sGzAWOhm69vGHFSm8yIkc5c3F2nbzm37kN1RpET465bG-AOCcIOiY3ynBNp7NH514Q8VQSz-9fy6CQ5WO-mnvCltbgwJLYbjnY5_3JlnUlvfJqChpEbxUI',
    alt: 'Cooking oils and cleaning aisles inside Sainik Canteen Kanhan',
    thumbAlt: 'Oils and cleaning section',
    caption: 'Cooking Oils & Cleaning Section',
    tag: 'Inside Store',
    area: 'interior',
  },
  {
    id: 'indoor-2',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCLjfCgsl4bAl_PJ-w2rFc3DqY05qJEVcdlxMoF6brRtohXJzUI-fZq_TuafiEBRnG2KPbf7_XhfZ5SSChWz307FAhZyQPKB0Y8IDF70Z_KcDaUZL5E6urEQooekU7QOeUzpYG2XZs_j5ouXqLxENSnSEftZExC6JLIyp2HRbcZTb8Z1cGDFdDmI9vZoZ0HCgqGjSOyjSxWps9fkbV5r21mze_He35BGiqi7A_yNtEeMRfi',
    alt: 'Packaged foods and sauces shelves inside Sainik Canteen Kanhan',
    thumbAlt: 'Packaged foods and sauces',
    caption: 'Packaged Foods & Sauces',
    tag: 'Inside Store',
    area: 'interior',
  },
  {
    id: 'indoor-3',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDP7GPu14I1LON60k8UPo_CJY0KRAqIWWFeDMF_iORNNR34zwWtRa-a2eKnMeN0Snje6T92ZxUGLNjkzf19bvcjKprBFXhe5a7TCyAtfgJO0c5lqoLmTpY6piVSuG6Hn1Udeym8fFz7hgUYvsNWkVn9S546JQxtOV-n-bHh9dbA6hyXpLNZjuI4XzPZy7ubdlbK5DOfJY5SGUN4xkpGLMtI7CWukT_Xu1F7Akr7H5wZL_xl',
    alt: 'Pulses, dal and dry staples section inside Sainik Canteen Kanhan',
    thumbAlt: 'Pulses and grains',
    caption: 'Pulses, Dal & Dry Staples',
    tag: 'Inside Store',
    area: 'interior',
  },
  {
    id: 'indoor-4',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCAeYAljVUqSplziSLO19bS7ByXEjz-Kc7wsiP-zSgNuE3VlUsYRF97AeApU-p3DeiI2CKuT2tjcnrxrdKxTd_Iv7lxJwU4kc498fvdeIUpEX2cBQVYSSBKwkOBU7U5EapoqSaEL_f2t-jG4OrbO_a-bir_euenx9Q2YBCSYvBEPw95DNo61T7t5jY1I0VzCTW6_DtZF2c_Vd_LJcZPptTyjfZ6PfqZ4Q7Ty20qZnVCnYIy',
    alt: 'Wide interior view of Sainik Canteen Kanhan showing monthly ration aisles',
    thumbAlt: 'Wide store interior',
    caption: 'Full Store & Monthly Ration',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBt1LYvuMihY1PXWd2hoCbJnDUhEdK54PFJXpHKGvJyrX8JfTcEe48QWllCpFsqXbahpPYexK-_dlp7wP4epIgBVkZHOhsPTq9oYP-9-1Bu6d7TVWanu221zpjOj642X6SkN2xbY2lMdTp8SCIrCiBdcCX0wqEX-_TRHWa4Uyr9TizT-brF7W4txUh3DcrljuMr8jPCo05-NYZCIT0_hzOMckgU4V6enJYmrUsPMEcNhlf71TKPcSjv6D1FkZw',
    imageAlt: 'Kitchen staples, cooking oil, rice, and flour',
  },
  {
    id: 'homecare',
    title: 'Home Care & Daily Essentials',
    discount: '15% – 50% off MRP',
    description:
      'Household cleaners, personal care favorites, and durable home utility products below printed price.',
    highlights: ['Detergents', 'Soaps', 'Toothpaste', 'Kitchenware', 'Flasks', 'Travel Bags'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCNWWooRNJH4kQiQxDfR99dxyNbIvatYtCXpS8PiDDOSTSqVqn_xRgC5jEJqITwXJ2pFsl49Elsx80mdAf0Ho9mf9q0-FkEhRSHfi_8maDTX4Tv8D_5W0YwZU6XaSLwYfvkHs211TH9SDqNGAu1XELXJwXpTT9JHeynfsPpSpHmyzhjX7fyJx0pICDm9_hKfDHfbGgEMtrvh6Qzza0FxdpZ_F2UCRXvDxyUscIRLgvw_pcL5Sqn6Y3B67C46EMy',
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
  src: STORE_PHOTOS[1].src,
  alt: 'Sainik Canteen Kanhan shop opening and entrance at Santaji Chauk',
};
