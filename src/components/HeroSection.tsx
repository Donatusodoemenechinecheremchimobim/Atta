import { ArrowRight } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

const KEY_FACTS = [
  {
    label: 'Established',
    value: '1965',
    note: 'Anglican Diocese of Ikeduru',
  },
  {
    label: 'Exam Accreditation',
    value: 'WAEC & NECO',
    note: 'Certified examination centre',
  },
  {
    label: 'Classes Admitted',
    value: 'JSS 1 – SS 3',
    note: 'Science & Arts tracks',
  },
  {
    label: 'Student Community',
    value: 'Co-Educational',
    note: 'Boys & girls since 2015',
  },
] as const;

export function HeroSection() {
  return (
    <section id="top" className="bg-[#FAFAF8] border-b border-[#E2E4DF]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-16">
        {/* Two-column stretched hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column: Institutional proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#525B55] tracking-wide flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Established 1965</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#14452F] font-semibold">WAEC &amp; NECO Certified</span>
                <span aria-hidden="true">·</span>
                <span>Atta, Ikeduru</span>
              </p>

              <h1 className="mt-4 sm:mt-5 font-serif text-[1.95rem] sm:text-4xl lg:text-[2.95rem] xl:text-[3.4rem] leading-[1.13] font-semibold tracking-tight text-[#171C19]">
                Six Decades of Character, Faith, and Academic Excellence.
              </h1>

              <p className="mt-4 sm:mt-6 text-[15px] sm:text-base lg:text-[17px] leading-[1.7] text-[#3E4741] max-w-[60ch]">
                <strong className="font-semibold text-[#171C19]">
                  {SCHOOL_INFO.officialName}
                </strong>{' '}
                — also popularly known as{' '}
                <span className="text-[#171C19]">{SCHOOL_INFO.popularName}</span> — is a{' '}
                <strong className="font-semibold text-[#171C19]">
                  WAEC and NECO certified
                </strong>{' '}
                co-educational Anglican secondary school. We admit both boys and girls from{' '}
                <strong className="font-semibold text-[#171C19]">JSS 1 to SS 3</strong>, with
                dedicated Science and Arts tracks preparing students for national examinations
                and purposeful lives.
              </p>
            </div>

            <div className="mt-7 sm:mt-8 pt-6 border-t border-[#E2E4DF] flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <a
                href="#admissions"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#14452F] hover:bg-[#0E3423] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F]"
              >
                <span>Apply for JSS 1 – SS 3</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#subjects"
                className="w-full sm:w-auto inline-flex items-center justify-center py-2.5 text-sm font-medium text-[#14452F] hover:text-[#0E3423] underline underline-offset-4 decoration-[#14452F]/40 hover:decoration-[#14452F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14452F]"
              >
                Explore Science &amp; Arts Subjects
              </a>
            </div>
          </div>

          {/* Right column: Dominant visual focal carrier */}
          <div className="lg:col-span-6 flex flex-col">
            <ResilientImage
              src={SCHOOL_INFO.images.campusHero}
              alt="Sunlit campus courtyard and classroom buildings of Atta High School, Atta Ikeduru"
              fallbackTitle={SCHOOL_INFO.officialName}
              fallbackSubtitle="Campus Grounds · Atta, Ikeduru"
              loading="eager"
              containerClassName="relative flex-1 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[430px] rounded-lg overflow-hidden border border-[#E2E4DF] bg-[#ECEEE9]"
              className="w-full h-full object-cover lg:h-full"
            />
            <p className="mt-2.5 text-xs font-serif italic text-[#525B55]">
              Campus life at Atta High School, Atta Ikeduru — WAEC &amp; NECO certified secondary education from JSS 1 to SS 3.
            </p>
          </div>
        </div>

        {/* Full-width 4-column institutional strip below the hero split (2x2 on phones, 4-col on laptops) */}
        <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-[#E2E4DF] grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6 sm:gap-8">
          {KEY_FACTS.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <p className="text-[11px] sm:text-xs font-medium text-[#525B55] tracking-wide">
                {fact.label}
              </p>
              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#171C19] tabular-nums">
                {fact.value}
              </p>
              <p className="text-xs leading-relaxed text-[#525B55]">{fact.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
