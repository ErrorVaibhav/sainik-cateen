import { Store, Phone, CornerUpRight } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-3 sm:py-4 flex items-center justify-between gap-3 sm:gap-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md shrink-0"
        >
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
            <Store className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-headline text-title-md sm:text-title-lg text-on-surface whitespace-nowrap">
              {STORE_INFO.name}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant sm:hidden whitespace-nowrap tabular-nums">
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
            className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-120 ease-out whitespace-nowrap shrink-0"
          >
            Daily Needs
          </a>
          <a
            href="#location"
            className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-120 ease-out whitespace-nowrap shrink-0"
          >
            Google Maps &amp; Hours
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={STORE_INFO.phoneHref}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-surface-container-low text-on-surface border border-outline-variant font-label hover:bg-surface-container transition-colors duration-120 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            <span className="text-label-lg tabular-nums">{STORE_INFO.phoneDisplay}</span>
          </a>
          <a
            href={STORE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md bg-primary text-on-primary font-label hover:bg-primary-container transition-colors duration-120 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
