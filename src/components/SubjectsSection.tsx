import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  EXAM_CERTIFICATIONS,
  SCHOOL_INFO,
  SUBJECT_TRACKS,
  type SubjectTrackId,
} from '../data/schoolData';
import { ResilientImage } from './ResilientImage';
import { SpotlightCard } from './InteractivePrimitives';

gsap.registerPlugin(ScrollTrigger);

const TRACK_ORDER: SubjectTrackId[] = ['science', 'arts', 'junior'];

export function SubjectsSection() {
  const [activeTrack, setActiveTrack] = useState<SubjectTrackId>('science');
  const sectionRef = useRef<HTMLElement | null>(null);
  const current = SUBJECT_TRACKS[activeTrack];
  const currentImage =
    current.imageKey === 'scienceLab'
      ? SCHOOL_INFO.images.scienceLab
      : SCHOOL_INFO.images.coedLearning;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current!.querySelectorAll('.gsap-exam-card'), {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current!.querySelector('.gsap-exam-grid'),
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="subjects" ref={sectionRef} className="bg-white border-b border-[#E2E4DF]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
        {/* Header & Science / Arts / Junior Track Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[#E2E4DF]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#14452F] tracking-wide">
              Subject Choice · Science &amp; Arts Departments
            </p>
            <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#171C19]">
              Choose Between Science and Arts — Built on a Solid Junior Foundation.
            </h2>
            <p className="mt-3 sm:mt-4 text-[15px] sm:text-base leading-[1.7] text-[#3E4741]">
              From JSS 1 to JSS 3, every student masters core subjects before choosing either
              the <strong className="font-semibold text-[#171C19]">Science Track</strong> or
              the <strong className="font-semibold text-[#171C19]">Arts Track</strong> in SS
              1 through SS 3 for WAEC and NECO success.
            </p>
          </div>

          {/* Responsive segmented selector with Motion shared layoutId highlight */}
          <div
            role="tablist"
            aria-label="Subject department choice"
            className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-[#F2F2EE] border border-[#E2E4DF] rounded-lg w-full sm:w-auto"
          >
            {TRACK_ORDER.map((trackId) => {
              const track = SUBJECT_TRACKS[trackId];
              const active = activeTrack === trackId;
              return (
                <button
                  key={trackId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTrack(trackId)}
                  className={`relative px-2.5 sm:px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 text-center whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-[#14452F] ${
                    active ? 'text-white' : 'text-[#3E4741] hover:text-[#171C19]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="subjects-active-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-md bg-[#14452F]"
                    />
                  )}
                  <span className="relative z-10">{track.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Subject Choice Details with fluid AnimatePresence transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTrack}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Left 7 columns: Subjects & Pathways */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#525B55] tabular-nums">
                {current.shortRange}
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#171C19]">
                {current.heading}
              </h3>
              <p className="mt-3 sm:mt-4 text-[15px] sm:text-base leading-[1.7] text-[#3E4741] max-w-[65ch]">
                {current.overview}
              </p>

              {/* Subject Breakdown: Specialized + Compulsory */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#E2E4DF]">
                <div>
                  <h4 className="text-sm font-semibold text-[#171C19]">
                    {activeTrack === 'junior'
                      ? 'Core Junior Subjects'
                      : `${current.tabLabel} Subjects`}
                  </h4>
                  <ul className="mt-3 divide-y divide-[#E2E4DF]/80 text-sm text-[#3E4741]">
                    {current.specializedSubjects.map((subject) => (
                      <li
                        key={subject}
                        className="py-2.5 transition-transform duration-150 hover:translate-x-1"
                      >
                        {subject}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#171C19]">
                    Compulsory Core Subjects
                  </h4>
                  <ul className="mt-3 divide-y divide-[#E2E4DF]/80 text-sm text-[#3E4741]">
                    {current.compulsorySubjects.map((subject) => (
                      <li
                        key={subject}
                        className="py-2.5 transition-transform duration-150 hover:translate-x-1"
                      >
                        {subject}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#E2E4DF]">
                    <p className="text-xs font-semibold text-[#14452F]">Examination Alignment</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#525B55]">
                      {current.examFocus}
                    </p>
                  </div>
                </div>
              </div>

              {/* Future Pathways */}
              <div className="mt-8 pt-6 border-t border-[#E2E4DF]">
                <h4 className="text-sm font-semibold text-[#171C19]">
                  {activeTrack === 'junior'
                    ? 'Junior Secondary Outcomes'
                    : 'University & Career Pathways'}
                </h4>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#3E4741]">
                  {current.careerPathways.map((pathway, idx) => (
                    <li key={pathway} className="flex items-baseline gap-2">
                      <span className="text-xs font-semibold text-[#14452F] tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{pathway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 5 columns: Department Photo + Track Guidance Callout */}
            <div className="lg:col-span-5 space-y-7">
              <figure>
                <ResilientImage
                  src={currentImage}
                  alt={current.imageCaption}
                  fallbackTitle={current.tabLabel}
                  fallbackSubtitle={current.shortRange}
                  containerClassName="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#E2E4DF] bg-[#ECEEE9]"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
                <figcaption className="mt-2.5 text-xs font-serif italic text-[#525B55]">
                  {current.imageCaption}
                </figcaption>
              </figure>

              <SpotlightCard className="p-5 sm:p-6 bg-[#FAFAF8] border border-[#E2E4DF] rounded-lg transition-colors duration-200 hover:border-[#14452F]/35">
                <p className="text-xs font-medium text-[#14452F]">
                  Academic Guidance · Science &amp; Arts
                </p>
                <h4 className="mt-2 font-serif text-xl font-semibold text-[#171C19]">
                  Need Help Choosing a Track?
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#525B55]">
                  Our teachers counsel JSS 3 and transfer students in selecting either Science
                  or Arts based on academic performance, interests, and future university goals.
                </p>
                <a
                  href="#admissions"
                  className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#14452F] hover:text-[#0E3423] underline underline-offset-4 decoration-[#14452F]/40 hover:decoration-[#14452F] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Apply for JSS 1 – SS 3</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </SpotlightCard>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* WAEC & NECO Certified Examination Centre Band */}
        <div className="mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-[#E2E4DF]">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#14452F] tracking-wide">
              National Accreditation · Approved Examination Centre
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#171C19]">
              A WAEC and NECO Certified Secondary School.
            </h3>
            <p className="mt-3 text-[15px] sm:text-base leading-[1.7] text-[#3E4741]">
              Atta High School, Atta Ikeduru is fully certified to register and present
              candidates for both <strong className="font-semibold text-[#171C19]">WAEC</strong>{' '}
              and <strong className="font-semibold text-[#171C19]">NECO</strong> senior
              secondary examinations, as well as the Junior Secondary{' '}
              <strong className="font-semibold text-[#171C19]">BECE</strong>, giving parents
              complete confidence in the recognition of every student’s credentials across
              Nigeria and abroad.
            </p>
          </div>

          <div className="gsap-exam-grid mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {EXAM_CERTIFICATIONS.map((exam) => (
              <SpotlightCard
                key={exam.code}
                className="gsap-exam-card p-6 bg-[#FAFAF8] border border-[#E2E4DF] rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-[#14452F]/40"
              >
                <p className="font-serif text-2xl font-semibold text-[#14452F]">
                  {exam.code}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#171C19]">{exam.fullName}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#525B55]">
                  {exam.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
