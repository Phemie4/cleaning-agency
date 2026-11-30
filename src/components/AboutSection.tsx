import { IMAGES } from '../data/agencyContent';
import { EditorialImage } from './EditorialImage';

const PRINCIPLES = [
  {
    number: '01.',
    title: 'Full-Time Trained Cleaners, Never Random Contractors',
    text: 'Every team member is background-checked, insured, and trained across kitchens, bathrooms, hardwood floors, natural stone, and upholstery before their first visit.',
  },
  {
    number: '02.',
    title: 'Family-Safe, Pet-Safe Plant Chemistry',
    text: 'We use neutral-pH plant-derived cleaners and filtered water that cut grease and grime thoroughly without leaving harsh bleach fumes or sticky residue.',
  },
  {
    number: '03.',
    title: 'Same Trusted Team Every Visit',
    text: 'Recurring homes and offices are matched with the same lead cleaner and crew every week, so they learn your preferences and routine.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-14 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative & Principles */}
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#666666] mb-3">
              About Luster
            </p>
            <h2 className="font-[Manrope] font-extrabold text-[#111111] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.03em] [text-wrap:balance]">
              Built on quiet{' '}
              <span className="highlight-mark">precision</span> and safe chemistry.
            </h2>
            <p className="mt-6 text-[16px] leading-[1.65] text-[#666666] max-w-[54ch]">
              Founded in 2019 to give busy households and local businesses a
              cleaning partner they can genuinely depend on, Luster pairs trained
              full-time professionals with non-toxic products safe for every room.
            </p>

            <div className="mt-10 divide-y divide-[#111111]/10 border-t border-b border-[#111111]/10">
              {PRINCIPLES.map((item) => (
                <div key={item.number} className="py-5 flex items-baseline gap-5">
                  <span className="font-mono text-[13px] font-medium text-[#666666] tabular-nums shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-[Manrope] font-bold text-[17px] text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#666666]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Attributable Testimonial Adjacent to Claim */}
            <blockquote className="mt-9 p-6 bg-white border border-[#111111]/10">
              <p className="text-[15px] leading-[1.65] text-[#111111]">
                “Before Luster, we spent every Sunday catching up on floors and
                dealing with harsh chemical smells from other services. Now both our
                home and our neighborhood office stay spotless every week, and we
                always get the exact same reliable crew.”
              </p>
              <footer className="mt-4 text-[13px] text-[#666666]">
                <span className="font-semibold text-[#111111]">Rachel Alvarez</span>
                <span aria-hidden="true"> · </span>
                <span>Operations Manager, Harborview Dental &amp; Home Client</span>
              </footer>
            </blockquote>
          </div>

          {/* Right Offset Botanical Still-Life */}
          <div className="lg:col-span-6 lg:pl-6">
            <EditorialImage
              src={IMAGES.aboutTools}
              alt="Amber glass plant-based cleaning bottles beside soft brushes and folded linen cloths"
              aspectClassName="aspect-[4/3]"
            />
            <div className="mt-4 flex items-center justify-between text-[13px] text-[#666666]">
              <span>Plant-Based pH-7.0 Kit · Safe for Families &amp; Pets</span>
              <span className="font-mono tabular-nums text-[#111111]">Est. 2019</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
