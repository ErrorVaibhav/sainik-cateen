import { STORE_INFO } from '../data/storeData';

export function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-center sm:text-left">
        <p className="font-label sm:font-body text-label-sm sm:text-body-md text-on-surface-variant">
          <span className="sm:hidden">{STORE_INFO.fullName} · 5% to 50% Off MRP Daily</span>
          <span className="hidden sm:inline">
            {STORE_INFO.fullName} · {STORE_INFO.shortAddress}
          </span>
        </p>
        <p className="hidden sm:block font-label text-label-sm text-on-surface-variant whitespace-nowrap">
          Daily Needs &amp; Groceries · 5% to 50% Off MRP
        </p>
      </div>
    </footer>
  );
}
