import { useState } from 'react';
import { Store } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { ScrollReveal } from './ScrollReveal';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="relative bg-[#090d0b]/82 backdrop-blur-xl border-t border-white/10">
      <div className="h-[3px] w-full tricolor-hairline" aria-hidden="true" />
      <ScrollReveal>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white border border-white/80 shadow-[0_2px_12px_rgba(255,148,54,0.18)] p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
              {logoError ? (
                <Store className="w-4 h-4 text-primary" aria-hidden="true" />
              ) : (
                <img
                  src={STORE_INFO.logoSrc}
                  alt="ASC Emblem"
                  className="w-full h-full object-contain"
                  onError={() => setLogoError(true)}
                />
              )}
            </div>
            <div>
              <p className="font-display font-bold text-sm text-white">
                {STORE_INFO.fullName} · {STORE_INFO.marathiName}
              </p>
              <p className="text-xs text-on-surface-variant">{STORE_INFO.shortAddress}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-on-surface-variant">
            <a href="#photos" className="hover:text-white transition-colors">
              Store Gallery
            </a>
            <a href="#categories" className="hover:text-white transition-colors">
              Daily Needs
            </a>
            <a href="#location" className="hover:text-white transition-colors">
              Location
            </a>
            <a
              href={STORE_INFO.phoneHref}
              className="font-mono tabular-nums text-secondary hover:underline"
            >
              {STORE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
