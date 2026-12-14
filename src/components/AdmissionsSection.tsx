import { type FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ADMISSION_CLASSES, ADMISSION_STEPS, SCHOOL_INFO } from '../data/schoolData';
import { SpotlightCard } from './InteractivePrimitives';

gsap.registerPlugin(ScrollTrigger);

interface InquiryFormState {
  guardianName: string;
  studentName: string;
  email: string;
  phone: string;
  targetClass: string;
  gender: 'Boy' | 'Girl';
  notes: string;
}

interface FormErrors {
  guardianName?: string;
  studentName?: string;
  email?: string;
  phone?: string;
}

const INITIAL_FORM: InquiryFormState = {
  guardianName: '',
  studentName: '',
  email: '',
  phone: '',
  targetClass: 'JSS 1',
  gender: 'Boy',
  notes: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AdmissionsSection() {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquiryFormState | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current!.querySelectorAll('.gsap-admission-step'), {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validate = (values: InquiryFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.guardianName.trim()) {
      nextErrors.guardianName = 'Please enter the parent or guardian full name.';
    }
    if (!values.studentName.trim()) {
      nextErrors.studentName = 'Please enter the prospective student name.';
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please provide a valid phone number (at least 7 digits).';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedRecord({ ...form });
  };

  const buildMailtoHref = (record: InquiryFormState) => {
    const subject = `Admission Inquiry (${record.targetClass}) — ${record.studentName}`;
    const bodyLines = [
      'Dear Rev. Canon Nnaemeka Nwanna,',
      '',
      'I would like to inquire about admission to Atta High School, Atta Ikeduru:',
      '',
      `Parent / Guardian Name: ${record.guardianName}`,
      `Prospective Student Name: ${record.studentName}`,
      `Student Gender: ${record.gender}`,
      `Target Class / Track: ${record.targetClass}`,
      `Phone Number: ${record.phone}`,
      `Reply Email: ${record.email}`,
      record.notes.trim() ? `Additional Notes: ${record.notes.trim()}` : '',
      '',
      'Thank you.',
    ].filter(Boolean);

    return `mailto:${SCHOOL_INFO.principal.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRecord(null);
  };

  return (
    <section id="admissions" ref={sectionRef} className="bg-[#FAFAF8] border-b border-[#E2E4DF]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left 5 columns: Admissions Guide */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#14452F] tracking-wide tabular-nums">
              Admissions · JSS 1 to SS 3 (Boys &amp; Girls)
            </p>
            <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#171C19]">
              Enroll Your Child at Atta High School, Atta Ikeduru.
            </h2>
            <p className="mt-3 sm:mt-4 text-[15px] sm:text-base leading-[1.7] text-[#3E4741]">
              We warmly welcome boys and girls applying into{' '}
              <strong className="font-semibold text-[#171C19]">JSS 1 through SS 3</strong>{' '}
              (including Science and Arts tracks for Senior Secondary) at our WAEC and NECO
              certified campus.
            </p>

            <ol className="mt-8 sm:mt-10 border-t border-[#E2E4DF] divide-y divide-[#E2E4DF]">
              {ADMISSION_STEPS.map((step) => (
                <li key={step.number} className="gsap-admission-step py-4 sm:py-5">
                  <p className="text-xs font-semibold text-[#14452F] tabular-nums">
                    {step.number}. {step.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#525B55]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Right 7 columns: Validated Admission Inquiry Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-5 sm:p-8 lg:p-10 bg-white border border-[#E2E4DF] rounded-lg transition-colors duration-200 hover:border-[#14452F]/30">
              <AnimatePresence mode="wait">
                {submittedRecord ? (
                  <motion.div
                    key="admissions-success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    role="status"
                    aria-live="polite"
                    className="space-y-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#14452F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-medium text-[#14452F]">
                          Inquiry Prepared Successfully
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#171C19]">
                          Thank you, {submittedRecord.guardianName}.
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#3E4741]">
                          Your admission inquiry for{' '}
                          <strong className="font-semibold text-[#171C19]">
                            {submittedRecord.studentName}
                          </strong>{' '}
                          ({submittedRecord.gender},{' '}
                          <span className="tabular-nums">{submittedRecord.targetClass}</span>) is
                          ready. Send it directly to Principal{' '}
                          <strong className="font-semibold text-[#171C19]">
                            {SCHOOL_INFO.principal.name}
                          </strong>{' '}
                          using the button below.
                        </p>
                      </div>
                    </div>

                    <dl className="border-y border-[#E2E4DF] py-4 space-y-2.5 text-sm">
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-[#525B55]">Target Class / Track</dt>
                        <dd className="font-medium text-[#171C19] tabular-nums">
                          {submittedRecord.targetClass}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-[#525B55]">Contact Email</dt>
                        <dd className="font-medium text-[#171C19] break-all">
                          {submittedRecord.email}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-[#525B55]">Phone Number</dt>
                        <dd className="font-medium text-[#171C19] tabular-nums">
                          {submittedRecord.phone}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-[#525B55]">Principal’s Email</dt>
                        <dd className="font-medium text-[#14452F] break-all">
                          {SCHOOL_INFO.principal.email}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={buildMailtoHref(submittedRecord)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#14452F] hover:bg-[#0E3423] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F]"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Send Inquiry via Email</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#171C19] bg-[#FAFAF8] hover:bg-[#F2F2EE] border border-[#E2E4DF] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#14452F]"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="admissions-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5 sm:space-y-6"
                  >
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#171C19]">
                        Admission Inquiry Form
                      </h3>
                      <p className="mt-1.5 text-sm text-[#525B55]">
                        Complete the details below for JSS 1 – SS 3 placement information from
                        the Principal’s Office.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label
                          htmlFor="guardianName"
                          className="block text-xs font-semibold text-[#171C19] mb-1.5"
                        >
                          Parent / Guardian Full Name
                        </label>
                        <input
                          id="guardianName"
                          type="text"
                          required
                          value={form.guardianName}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, guardianName: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.guardianName)}
                          aria-describedby={
                            errors.guardianName ? 'guardianName-error' : undefined
                          }
                          placeholder="e.g. Mr. Chinedu Okafor"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D4D7D0] rounded-md text-[#171C19] placeholder:text-[#8A928C] transition-colors duration-150 focus:bg-white focus:outline-none focus:border-[#14452F] focus:ring-2 focus:ring-[#14452F]/15"
                        />
                        {errors.guardianName && (
                          <p id="guardianName-error" className="mt-1.5 text-xs text-[#991B1B]">
                            {errors.guardianName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="studentName"
                          className="block text-xs font-semibold text-[#171C19] mb-1.5"
                        >
                          Prospective Student Full Name
                        </label>
                        <input
                          id="studentName"
                          type="text"
                          required
                          value={form.studentName}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, studentName: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.studentName)}
                          aria-describedby={errors.studentName ? 'studentName-error' : undefined}
                          placeholder="e.g. Adaobi Okafor"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D4D7D0] rounded-md text-[#171C19] placeholder:text-[#8A928C] transition-colors duration-150 focus:bg-white focus:outline-none focus:border-[#14452F] focus:ring-2 focus:ring-[#14452F]/15"
                        />
                        {errors.studentName && (
                          <p id="studentName-error" className="mt-1.5 text-xs text-[#991B1B]">
                            {errors.studentName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-[#171C19] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, email: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          placeholder="parent@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D4D7D0] rounded-md text-[#171C19] placeholder:text-[#8A928C] transition-colors duration-150 focus:bg-white focus:outline-none focus:border-[#14452F] focus:ring-2 focus:ring-[#14452F]/15"
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-1.5 text-xs text-[#991B1B]">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold text-[#171C19] mb-1.5"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          placeholder="e.g. +234 800 000 0000"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D4D7D0] rounded-md text-[#171C19] placeholder:text-[#8A928C] transition-colors duration-150 focus:bg-white focus:outline-none focus:border-[#14452F] focus:ring-2 focus:ring-[#14452F]/15 tabular-nums"
                        />
                        {errors.phone && (
                          <p id="phone-error" className="mt-1.5 text-xs text-[#991B1B]">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label
                          htmlFor="targetClass"
                          className="block text-xs font-semibold text-[#171C19] mb-1.5"
                        >
                          Class &amp; Track (JSS 1 – SS 3)
                        </label>
                        <select
                          id="targetClass"
                          value={form.targetClass}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, targetClass: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D4D7D0] rounded-md text-[#171C19] transition-colors duration-150 focus:bg-white focus:outline-none focus:border-[#14452F] focus:ring-2 focus:ring-[#14452F]/15 tabular-nums"
                        >
                          {ADMISSION_CLASSES.map((className) => (
                            <option key={className} value={className}>
                              {className}
                            </option>
                          ))}
                        </select>
                      </div>

                      <fieldset>
                        <legend className="block text-xs font-semibold text-[#171C19] mb-1.5">
                          Student Gender (Co-Educational)
                        </legend>
                        <div className="grid grid-cols-2 gap-2 p-1 bg-[#F2F2EE] border border-[#E2E4DF] rounded-md">
                          {(['Boy', 'Girl'] as const).map((option) => {
                            const active = form.gender === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setForm((prev) => ({ ...prev, gender: option }))}
                                aria-pressed={active}
                                className={`relative py-2 text-xs sm:text-sm font-medium rounded transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#14452F] ${
                                  active ? 'text-[#14452F]' : 'text-[#525B55] hover:text-[#171C19]'
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="admissions-gender-pill"
                                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    className="absolute inset-0 rounded bg-white shadow-xs"
                                  />
                                )}
                                <span className="relative z-10">{option}</span>
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>
                    </div>

                    <div>
                      <label
                        htmlFor="notes"
                        className="block text-xs font-semibold text-[#171C19] mb-1.5"
                      >
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        id="notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        placeholder="Share any questions regarding entrance dates, Science/Arts placement, or transfer requirements."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D4D7D0] rounded-md text-[#171C19] placeholder:text-[#8A928C] transition-colors duration-150 focus:bg-white focus:outline-none focus:border-[#14452F] focus:ring-2 focus:ring-[#14452F]/15"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#14452F] hover:bg-[#0E3423] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F]"
                      >
                        Request Admission Information
                      </motion.button>
                      <p className="text-xs text-[#525B55]">
                        Direct office email:{' '}
                        <a
                          href={`mailto:${SCHOOL_INFO.principal.email}`}
                          className="text-[#14452F] hover:underline break-all"
                        >
                          {SCHOOL_INFO.principal.email}
                        </a>
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
