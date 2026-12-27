import { ShieldCheck, LayoutGrid, BadgeCheck } from 'lucide-react';
import { STORE_CONFIG, type TrustPillar } from '../data/storeConfig';
import { ScrollReveal } from './ScrollReveal';

function PillarIcon({ icon }: { icon: TrustPillar['icon'] }) {
  const iconClass = 'w-6 h-6 text-[#1B5E3A] shrink-0';
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'aisles':
      return <LayoutGrid className={iconClass} aria-hidden="true" />;
    case 'quality':
      return <BadgeCheck className={iconClass} aria-hidden="true" />;
  }
}

export function TrustStrip() {
  return (
    <section
      aria-label="Why families trust Sainik Canteen Kanhan"
      className="bg-white border-y border-[#E4DFD4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
          {STORE_CONFIG.trustPillars.map((pillar, index) => (
            <ScrollReveal key={pillar.id} delayMs={index * 80}>
              <div className="flex flex-col items-start md:border-r md:last:border-r-0 md:border-[#ECE7DC] md:pr-8 lg:pr-10 md:last:pr-0 h-full">
                <div className="w-12 h-12 rounded-xl bg-[#EAF3ED] flex items-center justify-center mb-5 border border-[#1B5E3A]/10">
                  <PillarIcon icon={pillar.icon} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#141914]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[15px] text-[#4A4F47] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
