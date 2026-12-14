import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCHOOL_INFO } from '../data/schoolData';
import { SpotlightCard } from './InteractivePrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ContactFormState {
  senderName: string;
  senderEmail: string;
  topic: string;
  message: string;
}

interface ContactFormErrors {
  senderName?: string;
  senderEmail?: string;
  message?: string;
}

const CONTACT_TOPICS = [
  'General School Information',
  'Admissions (JSS 1 – SS 3)',
  'Science or Arts Subject Choice',
  'WAEC & NECO Examination Enquiries',
  'Alumni & Community Relations',
] as const;

const INITIAL_CONTACT: ContactFormState = {
  senderName: '',
  senderEmail: '',
  topic: CONTACT_TOPICS[0],
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<ContactFormState | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current!.querySelectorAll('.gsap-contact-block'), {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SCHOOL_INFO.principal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SCHOOL_INFO.principal.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ContactFormErrors = {};

    if (!form.senderName.trim()) {
      nextErrors.senderName = 'Please enter your full name.';
    }
    if (!form.senderEmail.trim() || !EMAIL_PATTERN.test(form.senderEmail.trim())) {
      nextErrors.senderEmail = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedMessage({ ...form });
  };

  const buildMailtoHref = (record: ContactFormState) => {
    const subject = `${record.topic} — ${record.senderName}`;
    const body = [
      `Dear ${SCHOOL_INFO.principal.name},`,
      '',
      record.message.trim(),
      '',
      `From: ${record.senderName}`,
      `Reply Email: ${record.senderEmail}`,
    ].join('\n');

    return `mailto:${SCHOOL_INFO.principal.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleReset = () => {
    setForm(INITIAL_CONTACT);
    setErrors({});
    setSubmittedMessage(null);
  };

  return (
    <section id="contact" ref={sectionRef} className="bg-white border-b border-[#E2E4DF]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
        <div className="gsap-contact-block max-w-2xl">
          <p className="text-xs font-medium text-[#14452F] tracking-wide">
            Contact Us · Principal’s Office &amp; Campus
          </p>
          <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#171C19]">
            Get in Touch with Atta High School, Atta Ikeduru.
          </h2>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-base leading-[1.7] text-[#3E4741]">
            Reach out to the Principal’s Office for enquiries about admissions (JSS 1 – SS 3),
            Science and Arts subject placement, WAEC and NECO examinations, or campus visits in
            Atta, Ikeduru.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 columns: Official Contact Details */}
          <div className="gsap-contact-block lg:col-span-5 space-y-6">
            <SpotlightCard className="p-5 sm:p-6 bg-[#FAFAF8] border border-[#E2E4DF] rounded-lg space-y-5 transition-colors duration-200 hover:border-[#14452F]/35">
              <div>
                <p className="text-xs font-medium text-[#525B55]">Principal’s Office</p>
                <p className="mt-1 font-serif text-xl font-semibold text-[#171C19]">
                  {SCHOOL_INFO.principal.name}
                </p>
                <p className="text-xs text-[#525B55] tabular-nums">
                  Principal ({SCHOOL_INFO.principal.tenure})
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E4DF]">
                <p className="text-xs font-medium text-[#525B55]">Official Email Address</p>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#171C19] break-all">
                  {SCHOOL_INFO.principal.email}
                </p>

                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`mailto:${SCHOOL_INFO.principal.email}?subject=${encodeURIComponent(
                      'School Enquiry — Atta High School, Atta Ikeduru'
                    )}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#14452F] hover:bg-[#0E3423] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F]"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email Principal</span>
                  </a>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={handleCopyEmail}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#171C19] bg-white hover:bg-[#F2F2EE] border border-[#E2E4DF] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#14452F]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#14452F]" aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#525B55]" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </SpotlightCard>

            <dl className="border-t border-[#E2E4DF] divide-y divide-[#E2E4DF]">
              <div className="py-4">
                <dt className="text-xs font-medium text-[#525B55]">School Location</dt>
                <dd className="mt-1 text-sm font-medium text-[#171C19]">
                  {SCHOOL_INFO.officialName}
                </dd>
                <dd className="mt-0.5 text-sm text-[#525B55]">{SCHOOL_INFO.location}</dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#525B55]">Proprietor</dt>
                <dd className="mt-1 text-sm text-[#171C19]">{SCHOOL_INFO.proprietor}</dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#525B55]">School Office Hours</dt>
                <dd className="mt-1 text-sm text-[#171C19] tabular-nums">
                  Monday – Friday · 8:00 AM – 3:00 PM (School Term)
                </dd>
              </div>
            </dl>
          </div>

          {/* Right 7 columns: Direct Contact Message Form */}
          <div className="gsap-contact-block lg:col-span-7">
            <SpotlightCard className="p-5 sm:p-8 bg-[#FAFAF8] border border-[#E2E4DF] rounded-lg transition-colors duration-200 hover:border-[#14452F]/30">
              <AnimatePresence mode="wait">
                {submittedMessage ? (
                  <motion.div
                    key="contact-success"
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
                          Message Ready to Send
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#171C19]">
                          Thank you, {submittedMessage.senderName}.
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#3E4741]">
                          Your message regarding{' '}
                          <strong className="font-semibold text-[#171C19]">
                            {submittedMessage.topic}
                          </strong>{' '}
                          is formatted for the Principal’s Office. Click below to open your email
                          app and send it directly to{' '}
                          <span className="font-medium text-[#14452F] break-all">
                            {SCHOOL_INFO.principal.email}
                          </span>
                          .
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={buildMailtoHref(submittedMessage)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#14452F] hover:bg-[#0E3423] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F]"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#171C19] bg-white hover:bg-[#F2F2EE] border border-[#E2E4DF] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#14452F]"
                      >
                        Write Another Message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#171C19]">
                        Send a Direct Message
                      </h3>
                      <p className="mt-1 text-sm text-[#525B55]">
                        Questions about campus visits, WAEC/NECO records, or community matters?
                        Write to us here.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#171C19] mb-1.5"
                        >
                          Your Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={form.senderName}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, senderName: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.senderName)}
                          aria-describedby={errors.senderName ? 'contact-name-error' : undefined}
                          placeholder="e.g. Mrs. Ngozi Eze"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D7D0] rounded-md text-[#171C19] placeholder:text-[#8A928C] transition-colors duration-150 focus:outline-none focus:border-[#14452F] focus:ring-2 focus:ring-[#14452F]/15"
                        />
                        {errors.senderName && (
                          <p id="contact-name-error" className="mt-1.5 text-xs text-[#991B1B]">
                            {errors.senderName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#171C19] mb-1.5"
                        >
                          Your Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={form.senderEmail}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, senderEmail: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.senderEmail)}
                          aria-describedby={
                            errors.senderEmail ? 'contact-email-error' : undefined
                          }
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D7D0] rounded-md text-[#171C19] placeholder:text-[#8A928C] transition-colors duration-150 focus:outline-none focus:border-[#14452F] focus:ring-2 focus:ring-[#14452F]/15"
                        />
                        {errors.senderEmail && (
                          <p id="contact-email-error" className="mt-1.5 text-xs text-[#991B1B]">
                            {errors.senderEmail}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#171C19] mb-1.5"
                      >
                        Enquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={form.topic}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, topic: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D7D0] rounded-md text-[#171C19] transition-colors duration-150 focus:outline-none focus:border-[#14452F] focus:ring-2 focus:ring-[#14452F]/15"
                      >
                        {CONTACT_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#171C19] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, message: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        placeholder="Write your question or request for Atta High School, Atta Ikeduru..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D7D0] rounded-md text-[#171C19] placeholder:text-[#8A928C] transition-colors duration-150 focus:outline-none focus:border-[#14452F] focus:ring-2 focus:ring-[#14452F]/15"
                      />
                      {errors.message && (
                        <p id="contact-message-error" className="mt-1.5 text-xs text-[#991B1B]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#14452F] hover:bg-[#0E3423] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F]"
                    >
                      Prepare Message to Principal’s Office
                    </motion.button>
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
