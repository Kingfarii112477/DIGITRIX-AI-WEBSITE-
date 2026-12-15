import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { BRAND } from '../data/agencyData';
import { ImageWithFallback } from './ImageWithFallback';
import {
  AGENCY_EASE,
  MagneticWrapper,
  ParallaxLayer,
} from './motion/MotionPrimitives';

const HEADLINE_LINE_1 = ['YOUR', 'VISION.'];
const HEADLINE_LINE_2 = ['POWERED', 'BY', 'AI.'];

const HERO_PARTICLES = [
  { id: 'p1', top: '18%', left: '7%', size: 'h-1.5 w-1.5', color: 'bg-[#22D3EE]', delay: '0s' },
  { id: 'p2', top: '28%', right: '8%', size: 'h-2 w-2', color: 'bg-[#7546EF]', delay: '1.2s' },
  { id: 'p3', bottom: '22%', left: '44%', size: 'h-1.5 w-1.5', color: 'bg-[#22D3EE]', delay: '2.1s' },
  { id: 'p4', top: '62%', left: '4%', size: 'h-1.5 w-1.5', color: 'bg-[#4263EB]', delay: '0.8s', desktopOnly: true },
  { id: 'p5', bottom: '16%', right: '18%', size: 'h-2 w-2', color: 'bg-[#4263EB]', delay: '1.7s', desktopOnly: true },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.4,
  });

  const textParallaxY = useTransform(smoothScroll, [0, 1], [0, -24]);
  const bgParallaxY = useTransform(smoothScroll, [0, 1], [0, 64]);
  const bgScale = useTransform(smoothScroll, [0, 1], [1.03, 1.1]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[680px] overflow-hidden border-b border-white/10 bg-[#0B1020] pt-16 text-white lg:min-h-[760px]"
    >
      {/* Full-Bleed Neural Network Hero Visual with Gentle Parallax & Floating Depth */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { y: bgParallaxY, scale: bgScale }
        }
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { y: [0, -10, 0] }
          }
          transition={
            prefersReduced
              ? undefined
              : { duration: 9, repeat: Infinity, ease: 'easeInOut' }
          }
          className="h-full w-full"
        >
          <ImageWithFallback
            src={BRAND.heroVisualUrl}
            alt="DIGITRIX AI 3D geometric glass neural network and luminous data pathways"
            fallbackTitle="DIGITRIX AI Neural Architecture"
            lazy={false}
            className="h-full w-full object-cover object-right opacity-95"
          />
        </motion.div>

        {/* Directional Dark Navy Scrim for Negative Space & Razor-Sharp Text Readability on Left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1020] via-[#0B1020]/90 to-[#0B1020]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-[#0B1020]/55 lg:hidden" />
      </motion.div>

      {/* Lightweight Parallax Ambient Lighting & Subtle Particles */}
      <ParallaxLayer
        targetRef={sectionRef}
        offset={['start start', 'end start']}
        yRange={[0, -80]}
        className="pointer-events-none absolute inset-0"
      >
        <div className="animate-ambient-drift absolute -top-28 left-[14%] h-80 w-80 rounded-full bg-[#4263EB]/14 blur-3xl" />
        <div className="animate-ambient-drift absolute bottom-0 right-[12%] h-72 w-72 rounded-full bg-[#7546EF]/12 blur-3xl" />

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
            className={`animate-particle absolute rounded-full opacity-50 ${particle.size} ${particle.color} ${
              particle.desktopOnly ? 'hidden sm:block' : 'block'
            }`}
          />
        ))}
      </ParallaxLayer>

      {/* Foreground Hero Content — Anchored in Clean Left Negative Space */}
      <div className="relative mx-auto flex min-h-[616px] max-w-[1200px] items-center px-4 py-14 sm:px-6 sm:py-20 lg:min-h-[696px] lg:px-8 lg:py-24">
        <motion.div
          style={prefersReduced ? undefined : { y: textParallaxY }}
          className="w-full max-w-2xl"
        >
          {/* Animated Official Logo Lockup */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.86, rotateY: -20, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.72, ease: AGENCY_EASE }}
            style={{ transformPerspective: 900 }}
            className="mb-7 flex items-center gap-4"
          >
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white p-2.5 shadow-lg shadow-[#0B1020]/40">
              <div
                aria-hidden="true"
                className="animate-orbit-slow pointer-events-none absolute -inset-1.5 rounded-[18px] border border-dashed border-[#22D3EE]/45"
              />
              <img
                src={BRAND.logoUrl}
                alt="DIGITRIX AI Official Emblem"
                className="relative h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="font-display text-sm font-bold tracking-wide text-white">
                {BRAND.name}
              </p>
              <motion.p
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.55,
                  delay: prefersReduced ? 0 : 0.16,
                  ease: AGENCY_EASE,
                }}
                className="text-sm font-medium text-[#22D3EE]"
              >
                {BRAND.tagline}
              </motion.p>
            </div>
          </motion.div>

          {/* 3D Perspective Word-by-Word Flip Headline */}
          <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.95rem)] font-extrabold leading-[1.08] tracking-tight text-white">
            <span className="block">
              {HEADLINE_LINE_1.map((word, idx) => (
                <span
                  key={word}
                  style={{ perspective: '900px' }}
                  className="mr-3 inline-block overflow-hidden align-bottom"
                >
                  <motion.span
                    className="inline-block origin-bottom"
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 0, y: '105%', rotateX: -52 }
                    }
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.65,
                      delay: prefersReduced ? 0 : 0.08 + idx * 0.09,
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
                <span
                  key={word}
                  style={{ perspective: '900px' }}
                  className="mr-3 inline-block overflow-hidden align-bottom"
                >
                  <motion.span
                    className="brand-text-gradient animate-gradient-text inline-block origin-bottom"
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 0, y: '105%', rotateX: -52 }
                    }
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.68,
                      delay: prefersReduced ? 0 : 0.28 + idx * 0.09,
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
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.62,
              delay: prefersReduced ? 0 : 0.5,
              ease: AGENCY_EASE,
            }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            We transform ideas into powerful digital experiences through creative
            design, intelligent technology, and AI-powered solutions.
          </motion.p>

          {/* Primary & Secondary CTAs with Magnetic & Click Feedback */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.62,
              delay: prefersReduced ? 0 : 0.6,
              ease: AGENCY_EASE,
            }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticWrapper>
              <motion.a
                href="#services"
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.16, ease: AGENCY_EASE }}
                className="brand-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#4263EB]/30 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.16}>
              <motion.a
                href="#contact"
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.16, ease: AGENCY_EASE }}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#22D3EE]/60 hover:bg-white/15 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                <MessageSquare
                  className="h-4 w-4 text-[#22D3EE]"
                  aria-hidden="true"
                />
                <span>Contact Us</span>
              </motion.a>
            </MagneticWrapper>
          </motion.div>

          {/* Quiet Agency Positioning Line */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: prefersReduced ? 0 : 0.6,
              delay: prefersReduced ? 0 : 0.74,
            }}
            className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/15 pt-6 text-xs font-medium text-slate-300 sm:text-sm"
          >
            <span>AI-Powered Digital Agency</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span>{BRAND.location}</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <a
              href={BRAND.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22D3EE] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
            >
              WhatsApp {BRAND.phoneDisplay}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
