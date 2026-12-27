import { Fragment } from 'react';
import { STORE_CONFIG } from '../data/storeConfig';

export function BrandsStrip() {
  return (
    <section
      aria-label="Trusted brands stocked in-store"
      className="bg-[#F2EFE8]/85 border-y border-[#E4DFD4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-8 text-center lg:text-left">
          <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#1B5E3A] shrink-0">
            {STORE_CONFIG.brandsHeading}:
          </p>

          <ul className="flex flex-wrap items-center justify-center lg:justify-end gap-x-4 gap-y-2 text-[#141914]">
            {STORE_CONFIG.brands.map((brand, index) => (
              <Fragment key={brand}>
                <li className="text-base sm:text-lg lg:text-[19px] font-extrabold tracking-tight">
                  {brand}
                </li>
                {index < STORE_CONFIG.brands.length - 1 && (
                  <li
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#D96B27] shrink-0"
                  />
                )}
              </Fragment>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
