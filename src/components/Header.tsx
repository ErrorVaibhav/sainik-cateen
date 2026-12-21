import { useState } from 'react';
import { Store, Phone, CornerUpRight } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

const LOGO_SRC = '/assets/aistudio/images_130a3a17.png';

export function Header() {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant/80 shadow-[0_1px_12px_rgba(34,27,24,0.04)]">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-2.5 sm:py-3.5 flex items-center justify-between gap-3 sm:gap-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md shrink-0 group"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white border border-outline-variant/90 shadow-[0_2px_8px_rgba(34,27,24,0.06)] p-0.5 flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-150 group-hover:scale-[1.03]">
            {logoError ? (
              <Store className="w-5 h-5 sm:w-6 sm:h-6 text-primary" aria-hidden="true" />
            ) : (
              <img
                src={LOGO_SRC}
                alt="ASC Ardh Sainik Canteen Emblem"
                className="w-full h-full object-contain"
                onError={() => setLogoError(true)}
              />
            )}
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-headline text-title-md sm:text-title-lg text-on-surface whitespace-nowrap">
              {STORE_INFO.name}
            </span>
            <span className="font-label text-label-sm text-secondary sm:hidden whitespace-nowrap tabular-nums">
              Kanhan · {STORE_INFO.rating}★
            </span>
            <span className="font-label text-label-sm text-on-surface-variant hidden sm:inline whitespace-nowrap">
              {STORE_INFO.shortLocation}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <a
            href="#top"
            className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-120 ease-out whitespace-nowrap shrink-0"
          >
            Store Photos
          </a>
          <a
            href="#categories"
            className="font-label text-label-lg text-on-surface-variant hover:text-secondary transition-colors duration-120 ease-out whitespace-nowrap shrink-0"
          >
            Daily Needs
          </a>
          <a
            href="#location"
            className="font-label text-label-lg text-on-surface-variant hover:text-kesar-ink transition-colors duration-120 ease-out whitespace-nowrap shrink-0"
          >
            Google Maps &amp; Hours
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={STORE_INFO.phoneHref}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-emerald-soft text-on-surface border border-emerald-border font-label hover:bg-secondary-container transition-colors duration-120 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            <span className="text-label-lg tabular-nums">{STORE_INFO.phoneDisplay}</span>
          </a>
          <a
            href={STORE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md bg-primary text-on-primary font-label hover:bg-primary-container transition-colors duration-120 ease-out whitespace-nowrap shrink-0 shadow-[0_2px_10px_rgba(132,9,18,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <CornerUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="text-label-sm sm:hidden">Maps</span>
            <span className="text-label-lg hidden sm:inline">Directions</span>
          </a>
        </div>
      </div>
    </header>
  );
}
