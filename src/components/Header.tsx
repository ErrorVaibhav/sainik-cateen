import { useState } from 'react';
import { Store, ArrowUpRight } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export function Header() {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[#090d0b]/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: ASC Emblem inside crisp white frame + Brand Title */}
        <a
          href="#top"
          className="flex items-center gap-3.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar rounded-lg"
        >
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white border border-white/80 shadow-[0_4px_18px_rgba(255,148,54,0.22)] p-0.5 flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-105">
            {logoError ? (
              <Store className="w-5 h-5 text-primary" aria-hidden="true" />
            ) : (
              <img
                src={STORE_INFO.logoSrc}
                alt="ASC Ardh Sainik Canteen Emblem"
                className="w-full h-full object-contain"
                onError={() => setLogoError(true)}
              />
            )}
          </div>
          <span className="font-display font-bold text-lg sm:text-[21px] tracking-tight text-white whitespace-nowrap shrink-0">
            {STORE_INFO.name}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-on-surface-variant"
        >
          <a
            href="#photos"
            className="nav-link-modern hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Store Gallery
          </a>
          <a
            href="#categories"
            className="nav-link-modern hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Daily Needs
          </a>
          <a
            href="#location"
            className="nav-link-modern hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Location &amp; Hours
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <a
            href={STORE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-all duration-200 shadow-[0_6px_22px_rgba(190,28,40,0.42)] hover:shadow-[0_8px_28px_rgba(217,38,52,0.55)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kesar focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d0b]"
          >
            <span>Get Directions</span>
            <ArrowUpRight
              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </header>
  );
}
