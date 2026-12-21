import { ArrowRight } from 'lucide-react';
import { CATEGORY_PACKS } from '../data/storeData';
import { StoreImage } from './StoreImage';
import { ScrollReveal } from './ScrollReveal';

export function CategoriesSection() {
  return (
    <section
      id="categories"
      className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-4 sm:py-10"
    >
      <ScrollReveal className="flex flex-col gap-1.5 sm:gap-2 mb-5 sm:mb-8">
        <h2 className="font-headline text-headline-md sm:text-headline-lg text-on-surface">
          Everything Under One Roof
        </h2>
        <p className="font-body text-body-md text-on-surface-variant">
          Every aisle carries canteen-rate savings from 5% to 50% below MRP.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {CATEGORY_PACKS.map((pack, index) => {
          const isKesarAccent = index === 0;
          return (
            <ScrollReveal key={pack.id} delayMs={index * 110} className="h-full">
              <article
                className={`h-full rounded-xl bg-surface-container-lowest/95 border overflow-hidden grid grid-cols-1 sm:grid-cols-5 items-stretch shadow-[0_6px_24px_rgba(34,27,24,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(34,27,24,0.08)] ${
                  isKesarAccent
                    ? 'border-kesar-border/75 hover:border-kesar/60'
                    : 'border-emerald-border/75 hover:border-secondary/60'
                }`}
              >
                <StoreImage
                  src={pack.image}
                  alt={pack.imageAlt}
                  fallbackLabel={pack.title}
                  loading="lazy"
                  className="sm:col-span-2 w-full h-48 sm:h-full object-cover"
                />
                <div className="sm:col-span-3 p-5 sm:p-6 flex flex-col justify-between gap-3">
                  <div>
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full font-label text-label-sm mb-2 border ${
                        isKesarAccent
                          ? 'bg-kesar-soft text-kesar-ink border-kesar-border/70'
                          : 'bg-emerald-soft text-secondary border-emerald-border/70'
                      }`}
                    >
                      {pack.discount}
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface">{pack.title}</h3>
                    <p className="font-body text-body-md text-on-surface-variant mt-1">
                      {pack.description}
                    </p>
                  </div>
                  <a
                    href="#location"
                    className={`inline-flex items-center gap-1 font-label text-label-lg hover:underline w-fit focus-visible:outline-none focus-visible:ring-2 rounded-sm ${
                      isKesarAccent
                        ? 'text-primary focus-visible:ring-kesar'
                        : 'text-secondary focus-visible:ring-secondary'
                    }`}
                  >
                    <span>Visit store in Kanhan</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
