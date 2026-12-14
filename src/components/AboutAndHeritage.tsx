import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HISTORICAL_MILESTONES, SCHOOL_INFO } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';
import { HeritageEmblem3D } from './HeritageEmblem3D';
import { SpotlightCard } from './InteractivePrimitives';

gsap.registerPlugin(ScrollTrigger);

export function AboutAndHeritage() {
  const [selectedEraId, setSelectedEraId] = useState<string>(HISTORICAL_MILESTONES[0].id);
  const aboutRef = useRef<HTMLElement | null>(null);
  const heritageRef = useRef<HTMLElement | null>(null);
  const chapelParallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (aboutRef.current) {
        gsap.from(aboutRef.current.querySelectorAll('.gsap-about-reveal'), {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }

      if (chapelParallaxRef.current && heritageRef.current) {
        gsap.fromTo(
          chapelParallaxRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: chapelParallaxRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (heritageRef.current) {
        gsap.from(heritageRef.current.querySelectorAll('.gsap-milestone'), {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: heritageRef.current.querySelector('.gsap-timeline-list'),
            start: 'top 85%',
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const handleSelectEra = (id: string) => {
    setSelectedEraId(id);
    const el = document.getElementById(`milestone-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <>
      {/* Identity, Principal's Welcome & Mission Section */}
      <section id="about" ref={aboutRef} className="bg-white border-b border-[#E2E4DF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Editorial Narrative & Official Record */}
            <div className="lg:col-span-7">
              <p className="gsap-about-reveal text-xs font-medium text-[#14452F] tracking-wide">
                About the School · Identity &amp; Mission
              </p>
              <h2 className="gsap-about-reveal mt-2.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#171C19]">
                One School, Deeply Rooted in Atta and Its Surrounding Communities.
              </h2>

              <div className="gsap-about-reveal mt-5 sm:mt-6 space-y-4 sm:space-y-5 text-[15px] sm:text-base leading-[1.75] text-[#3E4741] max-w-[65ch]">
                <p>
                  <strong className="font-semibold text-[#171C19]">
                    {SCHOOL_INFO.officialName}
                  </strong>{' '}
                  is widely and affectionately called{' '}
                  <strong className="font-semibold text-[#171C19]">
                    {SCHOOL_INFO.popularName}
                  </strong>{' '}
                  across Ikeduru and beyond. Whether families know us by our official name or
                  our popular community name, our commitment remains constant: raising
                  academically grounded, morally upright young men and women.
                </p>
                <p>
                  Originally established in 1965 as{' '}
                  <em className="font-serif text-[#171C19]">{SCHOOL_INFO.formerName}</em> to
                  provide secondary education for girls in Atta and its environs, the school
                  evolved to broaden educational access. In 2015, the Anglican Diocese of
                  Ikeduru converted the institution into a co-educational school admitting both
                  boys and girls from{' '}
                  <strong className="font-semibold text-[#171C19]">JSS 1 to SS 3</strong>, and
                  today we stand as a fully{' '}
                  <strong className="font-semibold text-[#171C19]">
                    WAEC and NECO certified
                  </strong>{' '}
                  institution offering strong Science and Arts tracks.
                </p>
              </div>

              {/* Clean Institutional Record Definition List */}
              <dl className="gsap-about-reveal mt-8 sm:mt-10 border-t border-[#E2E4DF] divide-y divide-[#E2E4DF]">
                <div className="py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 text-xs font-medium text-[#525B55]">
                    Official Name
                  </dt>
                  <dd className="sm:col-span-8 text-sm font-semibold text-[#171C19]">
                    {SCHOOL_INFO.officialName}
                  </dd>
                </div>
                <div className="py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 text-xs font-medium text-[#525B55]">
                    Popular Name
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-[#171C19]">
                    {SCHOOL_INFO.popularName}
                  </dd>
                </div>
                <div className="py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 text-xs font-medium text-[#525B55]">
                    Former Name (1965 – 2015)
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-[#171C19]">
                    {SCHOOL_INFO.formerName}
                  </dd>
                </div>
                <div className="py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 text-xs font-medium text-[#525B55]">
                    Certification
                  </dt>
                  <dd className="sm:col-span-8 text-sm font-semibold text-[#14452F]">
                    WAEC &amp; NECO Certified School (plus BECE)
                  </dd>
                </div>
                <div className="py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 text-xs font-medium text-[#525B55]">
                    Proprietor
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-[#171C19]">
                    {SCHOOL_INFO.proprietor}
                  </dd>
                </div>
                <div className="py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 text-xs font-medium text-[#525B55]">
                    Classes Offered
                  </dt>
                  <dd className="sm:col-span-8 text-sm font-medium text-[#171C19] tabular-nums">
                    JSS 1 – JSS 3 &amp; SS 1 – SS 3 (Science &amp; Arts · Boys &amp; Girls)
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Column: Current Principal Portrait & Welcome Note with Spotlight Follow */}
            <div className="gsap-about-reveal lg:col-span-5">
              <SpotlightCard className="p-5 sm:p-6 bg-[#FAFAF8] border border-[#E2E4DF] rounded-lg transition-colors duration-200 hover:border-[#14452F]/35">
                <p className="text-xs font-medium text-[#14452F] tabular-nums">
                  Current Principal · Serving Since 2015
                </p>

                <figure className="mt-4">
                  <ResilientImage
                    src={SCHOOL_INFO.principal.photo}
                    alt={`Portrait of ${SCHOOL_INFO.principal.name}, Principal of ${SCHOOL_INFO.officialName}`}
                    fallbackTitle={SCHOOL_INFO.principal.name}
                    fallbackSubtitle="Principal · 2015 – Present"
                    containerClassName="relative aspect-[3/4] max-w-[360px] mx-auto lg:max-w-none w-full rounded-md overflow-hidden border border-[#E2E4DF] bg-[#ECEEE9]"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                  <figcaption className="mt-3">
                    <p className="font-serif text-xl font-semibold text-[#171C19]">
                      {SCHOOL_INFO.principal.name}
                    </p>
                    <p className="text-xs text-[#525B55] tabular-nums">
                      Principal, Atta High School, Atta Ikeduru ({SCHOOL_INFO.principal.tenure})
                    </p>
                  </figcaption>
                </figure>

                <p className="mt-4 text-sm leading-[1.7] text-[#3E4741]">
                  Appointed in 2015, Rev. Canon Nnaemeka Nwanna guided the school’s successful
                  transition into a co-educational institution and continues to lead our students
                  in Anglican faith, academic discipline, and strong WAEC and NECO performance.
                </p>

                <div className="mt-5 pt-4 border-t border-[#E2E4DF]">
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[#14452F] hover:text-[#0E3423] underline underline-offset-4 decoration-[#14452F]/40 hover:decoration-[#14452F] transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Contact the Principal’s Office</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Heritage Timeline Section + Interactive 3D Academic Crest */}
      <section id="heritage" ref={heritageRef} className="bg-[#FAFAF8] border-b border-[#E2E4DF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-[#14452F] tracking-wide">
                Our History · 1965 to Present
              </p>
              <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#171C19]">
                A Rich Heritage of Resilience, Restoration, and Growth.
              </h2>
              <p className="mt-3 sm:mt-4 text-[15px] sm:text-base leading-[1.7] text-[#3E4741] max-w-[65ch]">
                From its founding by the Atta Anglican Christian Association in 1965 through
                post-war government stewardship, diocesan restoration in 2010 (with Mrs Constance
                Amaechi as Principal and Sir Emma Ukonu as Education Secretary), and its
                co-educational renewal in 2015, every era has strengthened our mission.
              </p>
            </div>

            {/* Interactive Three.js 3D Brass & Enamel Heritage Crest */}
            <div className="lg:col-span-4">
              <HeritageEmblem3D />
            </div>
          </div>

          {/* Architectural Heritage Banner with subtle GSAP parallax */}
          <figure className="mt-8 sm:mt-10">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] max-h-[420px] w-full rounded-lg overflow-hidden border border-[#E2E4DF] bg-[#ECEEE9]">
              <div ref={chapelParallaxRef} className="w-full h-[112%] -mt-[6%]">
                <ResilientImage
                  src={SCHOOL_INFO.images.heritageChapel}
                  alt="Historic Anglican school chapel and assembly hall grounds in late afternoon light"
                  fallbackTitle="Anglican Mission Heritage"
                  fallbackSubtitle="Diocese of Ikeduru · Since 1965"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-2.5 text-xs font-serif italic text-[#525B55]">
              Grounded in Anglican values, chapel fellowship, and community stewardship in Atta, Ikeduru since 1965.
            </figcaption>
          </figure>

          {/* Interactive Era Selector Controls with Motion shared layoutId highlight */}
          <div
            role="tablist"
            aria-label="Historical eras"
            className="mt-8 sm:mt-10 grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1.5 p-1.5 bg-[#F2F2EE] border border-[#E2E4DF] rounded-lg w-full sm:w-auto"
          >
            {HISTORICAL_MILESTONES.map((milestone) => {
              const active = selectedEraId === milestone.id;
              return (
                <button
                  key={milestone.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectEra(milestone.id)}
                  className={`relative px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap truncate tabular-nums focus-visible:outline-2 focus-visible:outline-[#14452F] ${
                    active ? 'text-white' : 'text-[#3E4741] hover:text-[#171C19]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="heritage-active-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-[#14452F]"
                    />
                  )}
                  <span className="relative z-10 sm:hidden">
                    {milestone.shortYear} · {milestone.eraLabel}
                  </span>
                  <span className="relative z-10 hidden sm:inline">
                    {milestone.year} · {milestone.eraLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Full Chronology */}
          <div className="gsap-timeline-list mt-6 sm:mt-8 border-t border-[#E2E4DF] divide-y divide-[#E2E4DF]">
            {HISTORICAL_MILESTONES.map((milestone, index) => {
              const isSelected = selectedEraId === milestone.id;
              return (
                <article
                  key={milestone.id}
                  id={`milestone-${milestone.id}`}
                  onClick={() => setSelectedEraId(milestone.id)}
                  className={`gsap-milestone py-6 sm:py-8 px-4 sm:px-6 my-2 rounded-lg transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-white border border-[#14452F]/25 shadow-[0_4px_20px_-8px_rgba(20,69,47,0.12)]'
                      : 'hover:bg-[#F2F2EE]/70 border border-transparent'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start">
                    <div className="lg:col-span-3">
                      <p className="text-xs font-medium text-[#525B55] tabular-nums">
                        0{index + 1}. {milestone.eraLabel}
                      </p>
                      <p className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#14452F] tabular-nums">
                        {milestone.year}
                      </p>
                    </div>

                    <div className="lg:col-span-9">
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#171C19]">
                        {milestone.title}
                      </h3>
                      <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-base leading-[1.75] text-[#3E4741] max-w-[68ch]">
                        {milestone.detail}
                      </p>
                      <p className="mt-3.5 text-xs leading-relaxed text-[#525B55]">
                        <span className="font-semibold text-[#171C19]">Key Stewardship: </span>
                        {milestone.keyFigures}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
