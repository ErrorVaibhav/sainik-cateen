import { useState, useEffect } from 'react';
import { Menu, X, Navigation } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

interface HeaderProps {
  storeName?: string;
  directionsUrl?: string;
}

export function Header({
  storeName = STORE_CONFIG.brand.name,
  directionsUrl = STORE_CONFIG.maps.directionsUrl,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-[4px] z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F4]/96 backdrop-blur-md shadow-[0_6px_22px_rgba(20,25,20,0.07)]'
          : 'bg-[#FAF8F4]'
      } border-b border-[#E4DFD4]`}
    >
      {/* Crisp subtle tricolor hairline directly below the live scroll progress bar */}
      <div className="tricolor-top-bar w-full opacity-90" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[74px] flex items-center justify-between gap-4">
          {/* Logo & Uploaded Circular Emblem */}
          <a
            href="#top"
            className="flex items-center gap-3 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27] rounded-lg pr-1"
            onClick={() => setMenuOpen(false)}
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border border-[#E4DFD4] bg-white shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-[1.05]">
              <img
                src={STORE_CONFIG.brand.emblemSrc}
                alt={STORE_CONFIG.brand.emblemAlt}
                className="w-full h-full object-cover scale-[1.09]"
              />
            </div>
            <div className="min-w-0">
              <span className="block text-[15px] sm:text-base font-extrabold tracking-tight text-[#141914] leading-tight truncate">
                {storeName}
              </span>
              <span className="block text-[11px] font-semibold text-[#1B5E3A] leading-tight truncate mt-0.5">
                {STORE_CONFIG.brand.marathiName}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {STORE_CONFIG.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link-clean text-sm font-semibold text-[#141914]/82 hover:text-[#141914] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D96B27] hover:bg-[#BE581A] text-white text-sm font-semibold transition-colors shadow-[0_6px_16px_rgba(217,107,39,0.28)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141914] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Directions</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden w-10 h-10 rounded-full border border-[#E4DFD4] bg-white text-[#141914] flex items-center justify-center hover:bg-[#F2EFE8] transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-[#E4DFD4] bg-[#FAF8F4] px-4 sm:px-6 pt-3 pb-5 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {STORE_CONFIG.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-3 rounded-xl text-[15px] font-semibold text-[#141914] hover:bg-[#F2EFE8] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 pt-3 border-t border-[#E4DFD4] flex flex-col gap-2.5">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D96B27] hover:bg-[#BE581A] text-white text-sm font-semibold transition-colors"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Directions</span>
            </a>
            <p className="text-center text-xs font-medium text-[#1B5E3A] pt-0.5">
              {STORE_CONFIG.hero.badge}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
