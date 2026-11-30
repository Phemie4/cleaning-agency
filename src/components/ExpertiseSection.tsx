import { ArrowUpRight, Check } from 'lucide-react';
import {
  EXPERTISE_DISCIPLINES,
  TEAM_SPECIALISTS,
  type TeamSpecialist,
} from '../data/agencyContent';
import type { ServiceTierId } from '../lib/quotation';
import { EditorialImage } from './EditorialImage';

interface ExpertiseSectionProps {
  selectedSpecialistId: string | null;
  onSelectSpecialist: (specialist: TeamSpecialist) => void;
  onQuoteWithSpecialist: (tier: ServiceTierId, specialistName?: string) => void;
}

export function ExpertiseSection({
  selectedSpecialistId,
  onSelectSpecialist,
  onQuoteWithSpecialist,
}: ExpertiseSectionProps) {
  const activeSpecialist =
    TEAM_SPECIALISTS.find((s) => s.id === selectedSpecialistId) ?? TEAM_SPECIALISTS[0];

  return (
    <section
      id="expertise"
      className="py-14 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#666666] mb-3">
              Expertise &amp; Field Specialists
            </p>
            <h2 className="font-[Manrope] font-extrabold text-[#111111] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.03em] [text-wrap:balance]">
              Select your lead{' '}
              <span className="highlight-mark">specialist</span> team.
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#666666] max-w-[40ch]">
            Choose a dedicated salaried specialist to lead your residence or studio
            service. Click any profile to preview credentials and launch a tailored quote.
          </p>
        </div>

        {/* 6 Selectable Professional Cleaning Team Profiles (Male & Female) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {TEAM_SPECIALISTS.map((person) => {
            const isSelected = activeSpecialist.id === person.id;
            return (
              <button
                key={person.id}
                type="button"
                onClick={() => onSelectSpecialist(person)}
                aria-pressed={isSelected}
                className={`group text-left bg-white transition-all duration-150 cursor-pointer flex flex-col justify-between border ${
                  isSelected
                    ? 'border-[#111111] ring-2 ring-[#111111]'
                    : 'border-[#111111]/12 hover:border-[#111111]/45'
                }`}
              >
                <div>
                  <div className="relative overflow-hidden">
                    <EditorialImage
                      src={person.portrait}
                      alt={`${person.name} — ${person.role}`}
                      aspectClassName="aspect-[4/4.3]"
                    />
                    {isSelected && (
                      <span className="absolute top-3 right-3 bg-[#FFD91A] text-[#111111] px-2.5 py-1 text-[12px] font-semibold inline-flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                        <span>Selected Lead</span>
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-[Manrope] font-bold text-[20px] tracking-[-0.02em] text-[#111111]">
                        {person.name}
                      </h3>
                      <span className="font-mono text-[12px] text-[#666666] tabular-nums shrink-0">
                        {person.experienceYears} yrs
                      </span>
                    </div>

                    <p className="mt-1 text-[14px] font-medium text-[#111111]/80">
                      {person.role}
                    </p>

                    <div className="mt-3 text-[13px] text-[#666666] leading-[1.5]">
                      {person.bio}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#111111]/10 flex items-center justify-between text-[12px] text-[#666666] bg-[#FAF9F6]">
                  <span className="font-medium text-[#111111] truncate pr-2">
                    {person.specialtyLabel}
                  </span>
                  <span className="font-mono tabular-nums shrink-0">
                    {person.completedSpaces}+ spaces
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Specialist Active Brief & Instant Quote Trigger */}
        <div className="mt-8 bg-white border border-[#111111]/15 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <div className="text-[12px] font-medium text-[#666666]">
              Active Specialist Selection · {activeSpecialist.languages}
            </div>
            <div className="font-[Manrope] font-bold text-[22px] text-[#111111]">
              {activeSpecialist.name} — {activeSpecialist.specialtyLabel}
            </div>
            <p className="text-[14px] text-[#666666] max-w-[64ch]">
              {activeSpecialist.bio}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onQuoteWithSpecialist(activeSpecialist.specialtyTier, activeSpecialist.name)
            }
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#111111] text-white text-[14px] font-semibold hover:bg-[#FFD91A] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book with {activeSpecialist.name.split(' ')[0]}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Core Surface Disciplines Reference Strip */}
        <div className="mt-16 pt-12 border-t border-[#111111]/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {EXPERTISE_DISCIPLINES.map((item) => (
            <div key={item.id} className="flex flex-col justify-between gap-4">
              <div>
                <div className="font-mono text-[13px] font-medium text-[#666666] tabular-nums">
                  {item.number}
                </div>
                <h3 className="mt-2 font-[Manrope] font-bold text-[18px] text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#666666]">
                  {item.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onQuoteWithSpecialist(item.id)}
                className="w-fit text-[13px] font-semibold text-[#111111] underline underline-offset-4 decoration-[#111111]/30 hover:decoration-[#111111] transition-colors cursor-pointer"
              >
                Book this service
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
