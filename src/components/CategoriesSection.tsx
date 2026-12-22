import { ArrowRight } from 'lucide-react';
import { CATEGORY_PACKS, AISLE_DEPARTMENTS } from '../data/storeData';
import { StoreImage } from './StoreImage';
import { SpotlightCard } from './SpotlightCard';
import { ScrollReveal } from './ScrollReveal';

export function CategoriesSection() {
  return (
    <section id="categories" className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-20">
      <ScrollReveal className="flex flex-col gap-2 mb-8 sm:mb-10 max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-kesar-ink">Daily Needs</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white text-balance">
          Everything under one roof
        </h2>
        <p className="text-base text-on-surface-variant text-pretty">
          Stock up on monthly household staples, pure oils, and everyday utility goods at steady
          canteen savings.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {CATEGORY_PACKS.map((pack, index) => {
          const isKesarAccent = index === 0;
          return (
            <ScrollReveal key={pack.id} delayMs={index * 110} className="h-full">
              <SpotlightCard className="h-full rounded-3xl bg-[#101613]/75 backdrop-blur-xl border border-white/10 shadow-[0_18px_46px_rgba(0,0,0,0.42)] transition-transform duration-300 hover:-translate-y-1">
                <article className="h-full grid grid-cols-1 sm:grid-cols-12 items-stretch group">
                  <div className="sm:col-span-5 relative overflow-hidden min-h-[220px]">
                    <StoreImage
                      src={pack.image}
                      alt={pack.imageAlt}
                      fallbackLabel={pack.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                    <div className="flex flex-col gap-2.5">
                      <span
                        className={`text-xs font-mono font-semibold tabular-nums ${
                          isKesarAccent ? 'text-kesar-ink' : 'text-secondary'
                        }`}
                      >
                        {pack.discount}
                      </span>
                      <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-white">
                        {pack.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-on-surface-variant">
                        {pack.description}
                      </p>
                      <p className="text-xs text-white/65 pt-1 leading-relaxed">
                        {pack.highlights.join(' · ')}
                      </p>
                    </div>

                    <a
                      href="#location"
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold w-fit transition-colors focus-visible:outline-none focus-visible:ring-2 rounded-sm ${
                        isKesarAccent
                          ? 'text-kesar-ink hover:text-white focus-visible:ring-kesar'
                          : 'text-secondary hover:text-white focus-visible:ring-secondary'
                      }`}
                    >
                      <span>Visit store in Kanhan</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </SpotlightCard>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Subtle Open Aisle Departments Directory */}
      <ScrollReveal delayMs={160} className="mt-8 sm:mt-10">
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="text-xs font-semibold tracking-wider text-on-surface-variant shrink-0">
            In-Store Aisles
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-on-surface-variant">
            {AISLE_DEPARTMENTS.map((dept, i) => (
              <span key={dept} className="inline-flex items-center gap-4">
                <span className="hover:text-white transition-colors cursor-default">{dept}</span>
                {i < AISLE_DEPARTMENTS.length - 1 && (
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
