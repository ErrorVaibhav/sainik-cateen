import { Droplets, Wheat, Sparkles, Home } from 'lucide-react';
import { STORE_CONFIG, type StoreCategory } from '../data/storeConfig';
import { StoreImage } from './StoreImage';
import { ScrollReveal } from './ScrollReveal';

function CategoryIcon({ icon }: { icon: StoreCategory['icon'] }) {
  const iconClass = 'w-5 h-5 text-[#1B5E3A] shrink-0';
  switch (icon) {
    case 'oil':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'grain':
      return <Wheat className={iconClass} aria-hidden="true" />;
    case 'spice':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'home':
      return <Home className={iconClass} aria-hidden="true" />;
  }
}

export function CategoryShowcase() {
  return (
    <section
      id="what-we-stock"
      className="scroll-mt-20 py-20 sm:py-24 bg-[#FAF8F4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <ScrollReveal className="max-w-2xl mb-12 sm:mb-14">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="h-[2px] w-8 bg-[#D96B27]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B5E3A]">
              What We Stock
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141914] leading-tight">
            Everyday Essentials, Ready on Our Shelves
          </h2>
          <p className="mt-3.5 text-base sm:text-[17px] text-[#4A4F47] leading-relaxed">
            A dependable selection of household groceries and family staples stocked exclusively for in-store shopping at Santaji chauk.
          </p>
        </ScrollReveal>

        {/* 2x2 Editorial Grid — no prices or buy buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {STORE_CONFIG.categories.map((category, index) => (
            <ScrollReveal key={category.id} delayMs={index * 75}>
              <article className="group h-full flex flex-col bg-white border border-[#E4DFD4] rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(20,25,20,0.04)] hover:border-[#C9C2B3] hover:shadow-[0_14px_34px_rgba(20,25,20,0.08)] hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F2EFE8]">
                  <StoreImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackLabel={category.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#D96B27]">
                        {category.subtitle}
                      </p>
                      <h3 className="mt-1 text-xl sm:text-[22px] font-bold tracking-tight text-[#141914]">
                        {category.title}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF3ED] flex items-center justify-center shrink-0">
                      <CategoryIcon icon={category.icon} />
                    </div>
                  </div>

                  <p className="mt-3 text-[15px] text-[#4A4F47] leading-relaxed">
                    {category.description}
                  </p>

                  {/* Clean unboxed typographic item list */}
                  <p className="mt-auto pt-5 border-t border-[#ECE7DC] text-xs sm:text-[13px] font-semibold text-[#141914]/82 leading-relaxed">
                    {category.items.join('  ·  ')}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
