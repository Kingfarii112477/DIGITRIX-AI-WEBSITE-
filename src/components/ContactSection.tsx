import { type FormEvent, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  UserCheck,
} from 'lucide-react';
import {
  BRAND,
  PRICING_PACKAGES,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/agencyData';
import {
  AGENCY_EASE,
  MagneticWrapper,
  ParallaxLayer,
  Perspective3DReveal,
} from './motion/MotionPrimitives';

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  ...PRICING_PACKAGES.map((p) => `${p.name} (${p.price})`),
  'General Digital Consultation',
];

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!service) {
      nextErrors.service = 'Please select a service or package.';
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message =
        'Please share a short project description (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedWhatsAppUrl(null);
      return;
    }

    const formattedInquiry = [
      'Hello DIGITRIX AI,',
      '',
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Interested In: ${service}`,
      '',
      'Project Details:',
      message.trim(),
    ].join('\n');

    const url = buildWhatsAppUrl(formattedInquiry);
    setPreparedWhatsAppUrl(url);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello DIGITRIX AI, I would like to discuss a digital project.'
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden border-t border-[#E4EAF5] bg-[#F7F9FF] py-20 lg:py-24"
    >
      <ParallaxLayer
        targetRef={sectionRef}
        yRange={[-40, 40]}
        className="pointer-events-none absolute -left-20 bottom-10"
      >
        <div className="h-80 w-80 rounded-full bg-[#7546EF]/9 blur-3xl" />
      </ParallaxLayer>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Perspective3DReveal direction="flip" className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#176BFF] uppercase">
            Contact Us
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#071638]">
            Let&apos;s Build Something Extraordinary Together.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#64708A]">
            Share your requirements below to start a structured WhatsApp
            conversation directly with {BRAND.founder}.
          </p>
        </Perspective3DReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Official Direct Contact Card — 3D Left Reveal */}
          <Perspective3DReveal
            direction="left"
            delay={0.08}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E4EAF5] bg-white p-7 shadow-xs transition-shadow duration-200 hover:shadow-md sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-[#071638]">
                  Direct Agency Contact
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64708A]">
                  Prefer a direct call or instant message? Reach out using the
                  official DIGITRIX AI contact channels below.
                </p>

                <dl className="mt-8 space-y-5 border-t border-[#E4EAF5] pt-6 text-sm">
                  <div className="group flex items-start gap-3.5">
                    <UserCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#176BFF] transition-transform duration-150 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[#64708A]">
                        Founder &amp; Leadership
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#071638]">
                        {BRAND.founder} — {BRAND.founderRole}
                      </dd>
                    </div>
                  </div>

                  <div className="group flex items-start gap-3.5">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#176BFF] transition-transform duration-150 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[#64708A]">
                        Phone
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={BRAND.phoneHref}
                          className="font-semibold text-[#071638] tabular-nums transition-colors hover:text-[#176BFF]"
                        >
                          {BRAND.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="group flex items-start gap-3.5">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#176BFF] transition-transform duration-150 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[#64708A]">
                        WhatsApp
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={directWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#071638] tabular-nums transition-colors hover:text-[#176BFF]"
                        >
                          {BRAND.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="group flex items-start gap-3.5">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#176BFF] transition-transform duration-150 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[#64708A]">
                        Location
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#071638]">
                        {BRAND.location}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-[#E4EAF5] pt-6">
                <MagneticWrapper className="w-full" strength={0.14}>
                  <motion.a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={prefersReduced ? undefined : { scale: 1.015 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.975 }}
                    transition={{ duration: 0.16, ease: AGENCY_EASE }}
                    className="brand-gradient inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#176BFF]/20 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat Directly on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </motion.a>
                </MagneticWrapper>
              </div>
            </div>
          </Perspective3DReveal>

          {/* Validated WhatsApp-Based Inquiry Form — 3D Right Reveal */}
          <Perspective3DReveal
            direction="right"
            delay={0.14}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#E4EAF5] bg-white p-7 shadow-xs sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#071638]">
                Project Inquiry Form
              </h3>
              <p className="mt-1.5 text-sm text-[#64708A]">
                Submitting this form validates your details and prepares your
                inquiry directly in WhatsApp.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#101B3C]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                      className={`mt-2 block w-full rounded-lg border bg-[#F7F9FF] px-3.5 py-2.5 text-sm text-[#101B3C] placeholder-[#64708A]/70 transition-all duration-200 hover:border-[#176BFF]/45 focus:border-[#176BFF] focus:bg-white focus:ring-3 focus:ring-[#176BFF]/12 focus:outline-none ${
                        errors.name ? 'border-red-600' : 'border-[#E4EAF5]'
                      }`}
                    />
                    <AnimatePresence>
                      {errors.name && (
                        <motion.p
                          id="contact-name-error"
                          initial={
                            prefersReduced
                              ? { opacity: 1 }
                              : { opacity: 0, y: -4 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.name}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#101B3C]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      className={`mt-2 block w-full rounded-lg border bg-[#F7F9FF] px-3.5 py-2.5 text-sm text-[#101B3C] placeholder-[#64708A]/70 transition-all duration-200 hover:border-[#176BFF]/45 focus:border-[#176BFF] focus:bg-white focus:ring-3 focus:ring-[#176BFF]/12 focus:outline-none ${
                        errors.email ? 'border-red-600' : 'border-[#E4EAF5]'
                      }`}
                    />
                    <AnimatePresence>
                      {errors.email && (
                        <motion.p
                          id="contact-email-error"
                          initial={
                            prefersReduced
                              ? { opacity: 1 }
                              : { opacity: 0, y: -4 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.email}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-[#101B3C]"
                  >
                    Select Service or Package
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={service}
                    onChange={(event) => {
                      setService(event.target.value);
                      if (errors.service) {
                        setErrors((prev) => ({ ...prev, service: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.service)}
                    className="mt-2 block w-full rounded-lg border border-[#E4EAF5] bg-[#F7F9FF] px-3.5 py-2.5 text-sm text-[#101B3C] transition-all duration-200 hover:border-[#176BFF]/45 focus:border-[#176BFF] focus:bg-white focus:ring-3 focus:ring-[#176BFF]/12 focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#101B3C]"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Tell us briefly about your business, goals, and timeline..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`mt-2 block w-full rounded-lg border bg-[#F7F9FF] px-3.5 py-2.5 text-sm text-[#101B3C] placeholder-[#64708A]/70 transition-all duration-200 hover:border-[#176BFF]/45 focus:border-[#176BFF] focus:bg-white focus:ring-3 focus:ring-[#176BFF]/12 focus:outline-none ${
                      errors.message ? 'border-red-600' : 'border-[#E4EAF5]'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.message && (
                      <motion.p
                        id="contact-message-error"
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { opacity: 0, y: -4 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.message}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <motion.button
                  type="submit"
                  whileHover={prefersReduced ? undefined : { scale: 1.01 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  transition={{ duration: 0.15, ease: AGENCY_EASE }}
                  className="brand-gradient inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#176BFF]/20 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                >
                  <span>Submit &amp; Continue to WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </form>

              <AnimatePresence>
                {preparedWhatsAppUrl && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={
                      prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: AGENCY_EASE }}
                    className="mt-6 rounded-xl border border-[#176BFF]/25 bg-[#F7F9FF] p-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#176BFF]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#071638]">
                          Your WhatsApp inquiry is ready
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#64708A]">
                          If WhatsApp did not open automatically in a new tab,
                          use the button below to send your formatted inquiry
                          directly to {BRAND.phoneDisplay}.
                        </p>
                        <a
                          href={preparedWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#071638] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0A2C75]"
                        >
                          <span>Open Inquiry in WhatsApp</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Perspective3DReveal>
        </div>
      </div>
    </section>
  );
}
