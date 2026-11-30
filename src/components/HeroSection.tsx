import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES } from '../data/agencyContent';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onNavigateBooking: () => void;
}

const VERTICAL_STATS = [
  { value: '4,800+', label: 'Homes & Offices Cleaned' },
  { value: '99.4%', label: 'Client Retention' },
  { value: '12 Yrs', label: 'Trusted Service' },
];

export function HeroSection({ onNavigateBooking }: HeroSectionProps) {
  return (
    <section className="pt-10 sm:pt-14 lg:pt-20 pb-20 lg:pb-24 overflow-x-clip">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Row: Oversized Two-Line Headline + Right-Aligned Vertical Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-9"
          >
            <h1 className="font-[Manrope] font-extrabold text-[#111111] text-[clamp(2.55rem,5.4vw,4.9rem)] leading-[1.04] tracking-[-0.035em]">
              <span className="block">Homes &amp; workspaces</span>
              <span className="block mt-1">
                effortlessly <span className="highlight-mark">spotless.</span>
              </span>
            </h1>

            {/* Paragraph + Black Primary Booking CTA */}
            <div className="mt-8 lg:mt-10 max-w-[46ch]">
              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#666666]">
                Reliable house, apartment, office, and deep-cleaning services
                delivered by vetted professionals using family- and pet-safe
                plant-based solutions.
              </p>

              <div className="mt-7 flex items-center">
                <button
                  type="button"
                  onClick={onNavigateBooking}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#111111] text-white text-[15px] font-semibold tracking-[-0.01em] hover:bg-[#FFD91A] hover:text-[#111111] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  <span>Booking</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right-Aligned Vertical Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 flex flex-row lg:flex-col flex-wrap lg:items-end justify-between lg:justify-start gap-6 lg:gap-8 lg:text-right pt-2"
          >
            {VERTICAL_STATS.map((stat) => (
              <div key={stat.value} className="flex flex-col lg:items-end">
                <span className="font-[Manrope] font-extrabold text-[30px] sm:text-[34px] leading-none tracking-[-0.03em] text-[#111111] tabular-nums">
                  {stat.value}
                </span>
                <span className="mt-1.5 text-[13px] font-medium text-[#666666]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Asymmetrical Two-Image Arrangement + Yellow Decorative Shape Behind Larger Photo */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Smaller Left Offset Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:mt-20"
          >
            <EditorialImage
              src={IMAGES.heroMarble}
              alt="Clean marble bathroom vanity with freshly folded cotton towels and soap"
              aspectClassName="aspect-[3/4]"
              priority
            />
            <div className="mt-3 flex items-center justify-between text-[13px] text-[#666666]">
              <span>Bathroom &amp; Linen Care</span>
              <span className="font-mono text-[#111111] tabular-nums">01</span>
            </div>
          </motion.div>

          {/* Larger Right Photograph with Yellow Decorative Background Shape */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:col-start-6"
          >
            <div className="relative pb-5 pr-5 sm:pb-7 sm:pr-7">
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-[88%] h-[86%] bg-[#FFD91A]"
              />
              <div className="relative z-10">
                <EditorialImage
                  src={IMAGES.heroLiving}
                  alt="Spotless sunlit living room with clean oak floors and tidy sofa"
                  aspectClassName="aspect-[4/3]"
                  priority
                />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[13px] text-[#666666] pr-5 sm:pr-7">
              <span>Bright Living Spaces · Weekly Home Care</span>
              <span className="font-mono text-[#111111] tabular-nums">02</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
