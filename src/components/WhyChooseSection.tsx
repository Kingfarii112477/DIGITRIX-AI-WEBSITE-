import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Award,
  Compass,
  Lightbulb,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/agencyData';
import {
  AGENCY_EASE,
  CountUpNumber,
  ParallaxLayer,
  Perspective3DReveal,
  TiltCard,
} from './motion/MotionPrimitives';

function ValueIcon({ iconKey }: { iconKey: WhyChooseItem['iconKey'] }) {
  const iconClass = 'h-5 w-5';
  switch (iconKey) {
    case 'lightbulb':
      return <Lightbulb className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      className="relative overflow-hidden border-y border-[#E4EAF5] bg-[#F7F9FF] py-20 lg:py-24"
    >
      {/* Scroll-Driven Parallax & Rotating Geometric Accent */}
      <ParallaxLayer
        targetRef={sectionRef}
        yRange={[-50, 50]}
        rotateRange={[0, 42]}
        className="pointer-events-none absolute -top-20 right-10"
      >
        <div className="h-72 w-72 rounded-full border border-[#176BFF]/12 bg-[#176BFF]/7 blur-2xl" />
      </ParallaxLayer>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Perspective3DReveal direction="flip" className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#176BFF] uppercase">
            Why Choose Us
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#071638]">
            Why Businesses Choose DIGITRIX AI
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#64708A]">
            Every engagement combines thoughtful creative craft with practical
            AI-assisted workflows so businesses get reliable, modern results.
          </p>
        </Perspective3DReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const indexNum = Number(item.number);
            return (
              <Perspective3DReveal
                key={item.number}
                direction="up"
                delay={idx * 0.06}
                className="flex"
              >
                <TiltCard
                  maxTilt={5.5}
                  glowColor="rgba(23, 107, 255, 0.12)"
                  className="flex w-full rounded-2xl"
                >
                  <div
                    style={{ transformStyle: 'preserve-3d' }}
                    className="group relative w-full overflow-hidden rounded-2xl border border-[#E4EAF5] bg-white p-6 transition-colors duration-200 hover:border-[#176BFF]/45 hover:shadow-lg hover:shadow-[#176BFF]/8 sm:p-7"
                  >
                    <div
                      style={
                        prefersReduced
                          ? undefined
                          : { transform: 'translateZ(18px)' }
                      }
                      className="flex items-center justify-between"
                    >
                      <motion.div
                        whileHover={
                          prefersReduced
                            ? undefined
                            : { scale: 1.1, rotate: -6 }
                        }
                        transition={{ duration: 0.18, ease: AGENCY_EASE }}
                        className="brand-gradient-subtle flex h-11 w-11 items-center justify-center rounded-xl text-[#176BFF] transition-colors duration-200 group-hover:bg-[#176BFF] group-hover:text-white"
                      >
                        <ValueIcon iconKey={item.iconKey} />
                      </motion.div>
                      <span className="font-display text-sm font-bold text-[#64708A]">
                        <CountUpNumber
                          target={indexNum}
                          padZero={2}
                          durationMs={650}
                        />
                      </span>
                    </div>

                    <div
                      style={
                        prefersReduced
                          ? undefined
                          : { transform: 'translateZ(14px)' }
                      }
                    >
                      <h3 className="font-display mt-5 text-lg font-bold tracking-tight text-[#071638]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#64708A]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </Perspective3DReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
