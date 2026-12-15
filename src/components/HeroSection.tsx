import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { BRAND } from '../data/agencyData';
import { ImageWithFallback } from './ImageWithFallback';
import {
  AGENCY_EASE,
  MagneticWrapper,
  TiltCard,
} from './motion/MotionPrimitives';

const HEADLINE_LINE_1 = ['YOUR', 'VISION.'];
const HEADLINE_LINE_2 = ['POWERED', 'BY', 'AI.'];

const HERO_PARTICLES = [
  { id: 'p1', top: '14%', left: '8%', size: 'h-2 w-2', color: 'bg-[#176BFF]', delay: '0s' },
  { id: 'p2', top: '26%', right: '6%', size: 'h-2.5 w-2.5', color: 'bg-[#7546EF]', delay: '1.2s' },
  { id: 'p3', bottom: '20%', left: '42%', size: 'h-1.5 w-1.5', color: 'bg-[#16C8F5]', delay: '2.1s' },
  { id: 'p4', top: '58%', left: '5%', size: 'h-1.5 w-1.5', color: 'bg-[#16C8F5]', delay: '0.8s', desktopOnly: true },
  { id: 'p5', bottom: '14%', right: '14%', size: 'h-2 w-2', color: 'bg-[#176BFF]', delay: '1.7s', desktopOnly: true },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const orbitalParallaxY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden border-b border-[#E4EAF5] bg-[#F7F9FF]"
    >
      {/* Dynamic Blue & Purple Gradient Lighting */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: orbitalParallaxY }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="animate-ambient-drift absolute -top-32 right-[-6%] h-[440px] w-[440px] rounded-full bg-[#176BFF]/12 blur-3xl" />
        <div className="animate-ambient-drift absolute -bottom-28 left-[8%] h-[360px] w-[360px] rounded-full bg-[#7546EF]/11 blur-3xl" />

        {/* Orbital Light Trails (SVG arcs, GPU rotation) */}
        <svg
          viewBox="0 0 800 800"
          className="animate-orbit-slow absolute -right-44 -top-44 hidden h-[680px] w-[680px] opacity-35 md:block"
          fill="none"
        >
          <defs>
            <linearGradient id="hero-orbit-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#176BFF" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#16C8F5" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#7546EF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="400"
            cy="400"
            r="340"
            stroke="url(#hero-orbit-grad-1)"
            strokeWidth="1.5"
            strokeDasharray="180 420"
            strokeLinecap="round"
          />
          <circle
            cx="400"
            cy="400"
            r="260"
            stroke="url(#hero-orbit-grad-1)"
            strokeWidth="1"
            strokeDasharray="110 340"
            strokeLinecap="round"
          />
        </svg>

        <svg
          viewBox="0 0 600 600"
          className="animate-orbit-reverse absolute -bottom-36 -left-36 hidden h-[500px] w-[500px] opacity-30 lg:block"
          fill="none"
        >
          <defs>
            <linearGradient id="hero-orbit-grad-2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7546EF" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#176BFF" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#16C8F5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="300"
            cy="300"
            r="240"
            stroke="url(#hero-orbit-grad-2)"
            strokeWidth="1.25"
            strokeDasharray="140 310"
            strokeLinecap="round"
          />
        </svg>

        {/* Lightweight Floating Technology Particles (reduced count on mobile) */}
        {HERO_PARTICLES.map((particle) => (
          <span
            key={particle.id}
            style={{
              top: particle.top,
              left: particle.left,
              right: particle.right,
              bottom: particle.bottom,
              animationDelay: particle.delay,
            }}
            className={`animate-particle absolute rounded-full opacity-45 ${particle.size} ${particle.color} ${
              particle.desktopOnly ? 'hidden sm:block' : 'block'
            }`}
          />
        ))}
      </motion.div>

      <div className="relative mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            {/* Dramatic Animated Official Logo Entrance */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.65, ease: AGENCY_EASE }}
              className="mb-7 flex items-center gap-4"
            >
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E4EAF5] bg-white p-2.5 shadow-sm">
                <div
                  aria-hidden="true"
                  className="animate-orbit-slow pointer-events-none absolute -inset-1.5 rounded-[18px] border border-dashed border-[#176BFF]/30"
                />
                <img
                  src={BRAND.logoUrl}
                  alt="DIGITRIX AI Official Emblem"
                  className="relative h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-sm font-bold tracking-wide text-[#071638]">
                  {BRAND.name}
                </p>
                <motion.p
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.55,
                    delay: prefersReduced ? 0 : 0.16,
                    ease: AGENCY_EASE,
                  }}
                  className="text-sm font-medium text-[#64708A]"
                >
                  {BRAND.tagline}
                </motion.p>
              </div>
            </motion.div>

            {/* Word-by-Word Choreographed Headline */}
            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#071638]">
              <span className="block">
                {HEADLINE_LINE_1.map((word, idx) => (
                  <span key={word} className="mr-3 inline-block overflow-hidden align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: '100%' }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.55,
                        delay: prefersReduced ? 0 : 0.1 + idx * 0.08,
                        ease: AGENCY_EASE,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
              <span className="mt-1 block">
                {HEADLINE_LINE_2.map((word, idx) => (
                  <span key={word} className="mr-3 inline-block overflow-hidden align-bottom">
                    <motion.span
                      className="brand-text-gradient animate-gradient-text inline-block"
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: '100%' }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.58,
                        delay: prefersReduced ? 0 : 0.28 + idx * 0.08,
                        ease: AGENCY_EASE,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.6,
                delay: prefersReduced ? 0 : 0.48,
                ease: AGENCY_EASE,
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#64708A] sm:text-lg"
            >
              We transform ideas into powerful digital experiences through creative
              design, intelligent technology, and AI-powered solutions.
            </motion.p>

            {/* Primary & Secondary CTAs with Magnetic & Click Feedback */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.6,
                delay: prefersReduced ? 0 : 0.58,
                ease: AGENCY_EASE,
              }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticWrapper>
                <motion.a
                  href="#services"
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.16, ease: AGENCY_EASE }}
                  className="brand-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#176BFF]/20 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.16}>
                <motion.a
                  href="#contact"
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.16, ease: AGENCY_EASE }}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#E4EAF5] bg-white px-6 py-3 text-sm font-semibold text-[#101B3C] transition-colors duration-150 hover:border-[#176BFF]/45 hover:text-[#176BFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                >
                  <MessageSquare
                    className="h-4 w-4 text-[#176BFF]"
                    aria-hidden="true"
                  />
                  <span>Contact Us</span>
                </motion.a>
              </MagneticWrapper>
            </motion.div>

            {/* Quiet Unboxed Agency Positioning Line */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.6,
                delay: prefersReduced ? 0 : 0.72,
              }}
              className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E4EAF5] pt-6 text-xs font-medium text-[#64708A] sm:text-sm"
            >
              <span>AI-Powered Digital Agency</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND.location}</span>
              <span aria-hidden="true">·</span>
              <a
                href={BRAND.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0A2C75] underline decoration-[#E4EAF5] underline-offset-4 transition-colors hover:text-[#176BFF]"
              >
                WhatsApp {BRAND.phoneDisplay}
              </a>
            </motion.div>
          </div>

          {/* Right 3D Parallax Visual Showcase Column */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.75,
              delay: prefersReduced ? 0 : 0.22,
              ease: AGENCY_EASE,
            }}
            style={prefersReduced ? undefined : { y: visualParallaxY }}
            className="flex lg:col-span-6"
          >
            <TiltCard
              maxTilt={4}
              glowColor="rgba(22, 200, 245, 0.14)"
              className="flex w-full rounded-2xl"
            >
              <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4EAF5] bg-white p-3 shadow-lg shadow-[#071638]/6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F7F9FF] lg:h-full lg:aspect-auto lg:min-h-[410px]">
                  <ImageWithFallback
                    src={BRAND.heroVisualUrl}
                    alt="Abstract 3D architectural glass and cobalt digital sculpture representing DIGITRIX AI intelligent technology"
                    fallbackTitle="DIGITRIX AI Digital Architecture"
                    lazy={false}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />

                  {/* Subtle Glassmorphic Identity Overlay */}
                  <motion.div
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.55,
                      delay: prefersReduced ? 0 : 0.55,
                      ease: AGENCY_EASE,
                    }}
                    className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-xl border border-white/65 bg-white/88 px-4 py-3 shadow-sm backdrop-blur-md"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-[#071638] truncate">
                        Creative Design &amp; Intelligent Systems
                      </p>
                      <p className="text-xs text-[#64708A] truncate">
                        Branding · AI Video · Web Development · Automation
                      </p>
                    </div>
                    <img
                      src={BRAND.logoUrl}
                      alt="DIGITRIX AI Mark"
                      className="h-8 w-auto shrink-0 object-contain"
                    />
                  </motion.div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
