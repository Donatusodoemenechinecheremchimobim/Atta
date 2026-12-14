import { SCHOOL_INFO } from '../data/schoolData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171C19] text-[#E6EAE7]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          <div className="md:col-span-6 space-y-3">
            <p className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {SCHOOL_INFO.officialName}
            </p>
            <p className="text-sm text-[#B8C2BC] max-w-[54ch] leading-relaxed">
              Also popularly known as {SCHOOL_INFO.popularName}. Formerly{' '}
              {SCHOOL_INFO.formerName} (Est. {SCHOOL_INFO.foundedYear}). A{' '}
              <strong className="font-medium text-white">WAEC &amp; NECO certified</strong>{' '}
              co-educational secondary school of the {SCHOOL_INFO.proprietor}, admitting boys
              and girls from {SCHOOL_INFO.classesAdmitted}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#9AA69F]">Navigation</p>
            <ul className="space-y-2.5 text-sm text-[#D6DDD8]">
              <li>
                <a href="#about" className="hover:text-white transition-colors duration-150">
                  About the School
                </a>
              </li>
              <li>
                <a href="#heritage" className="hover:text-white transition-colors duration-150">
                  Our Heritage (1965 – Present)
                </a>
              </li>
              <li>
                <a href="#subjects" className="hover:text-white transition-colors duration-150">
                  Subjects (Science &amp; Arts)
                </a>
              </li>
              <li>
                <a
                  href="#admissions"
                  className="hover:text-white transition-colors duration-150"
                >
                  Admissions (JSS 1 – SS 3)
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors duration-150">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#9AA69F]">
              Principal’s Office
            </p>
            <div className="space-y-2 text-sm text-[#D6DDD8]">
              <p className="font-medium text-white">{SCHOOL_INFO.principal.name}</p>
              <p className="text-xs text-[#B8C2BC]">Principal (2015 – Present)</p>
              <p className="pt-1">
                <a
                  href={`mailto:${SCHOOL_INFO.principal.email}`}
                  className="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white break-all transition-colors duration-150"
                >
                  {SCHOOL_INFO.principal.email}
                </a>
              </p>
              <p className="text-xs text-[#B8C2BC] pt-1">{SCHOOL_INFO.location}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs text-[#9AA69F]">
          <p>
            &copy; {currentYear} {SCHOOL_INFO.officialName}. All rights reserved.
          </p>
          <p>{SCHOOL_INFO.proprietor}</p>
        </div>
      </div>
    </footer>
  );
}
