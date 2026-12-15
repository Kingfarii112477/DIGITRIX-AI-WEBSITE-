import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Info } from 'lucide-react';
import {
  PRICING_DISCLAIMER,
  PRICING_PACKAGES,
  buildWhatsAppUrl,
} from '../data/agencyData';
import {
  AGENCY_EASE,
  CountUpNumber,
  ParallaxLayer,
  Perspective3DReveal,
  ScrollReveal,
  TiltCard,
} from './motion/MotionPrimitives';

export function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative overflow-hidden bg-white py-20 lg:py-24"
    >
      {/* Scroll Parallax Ambient Aura */}
      <ParallaxLayer
        targetRef={sectionRef}
        yRange={[-45, 45]}
        className="pointer-events-none absolute -left-24 top-32"
      >
        <div className="h-80 w-80 rounded-full bg-[#176BFF]/6 blur-3xl" />
      </ParallaxLayer>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Perspective3DReveal direction="flip" className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#176BFF] uppercase">
            Pricing Packages
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#071638]">
            Flexible Packages for Every Need
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#64708A]">
            Transparent introductory packages designed for businesses building or
            refreshing their digital presence.
          </p>
        </Perspective3DReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);
            const whatsappHref = buildWhatsAppUrl(pkg.whatsappMessage);

            return (
              <Perspective3DReveal
                key={pkg.id}
                direction="flip"
                delay={idx * 0.08}
                className="flex"
              >
                <TiltCard
                  maxTilt={isFeatured ? 6.5 : 4.5}
                  glowColor={
                    isFeatured
                      ? 'rgba(22, 200, 245, 0.18)'
                      : 'rgba(23, 107, 255, 0.1)'
                  }
                  className="flex w-full rounded-2xl"
                >
                  <div
                    className={`relative flex w-full rounded-2xl transition-shadow duration-200 ${
                      isFeatured
                        ? 'p-[2px] shadow-xl shadow-[#176BFF]/22'
                        : 'hover:shadow-lg hover:shadow-[#071638]/6'
                    }`}
                  >
                    {isFeatured && (
                      <div
                        aria-hidden="true"
                        style={{ backgroundSize: '200% 200%' }}
                        className="animate-gradient-text pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-[#176BFF] via-[#16C8F5] to-[#7546EF]"
                      />
                    )}

                    <article
                      style={{ transformStyle: 'preserve-3d' }}
                      className={`relative flex w-full flex-col justify-between rounded-[15px] p-6 sm:p-7 ${
                        isFeatured
                          ? 'bg-[#071638] text-white'
                          : 'border border-[#E4EAF5] bg-[#F7F9FF] text-[#101B3C]'
                      }`}
                    >
                      <div
                        style={
                          prefersReduced
                            ? undefined
                            : { transform: 'translateZ(18px)' }
                        }
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <h3
                            className={`font-display text-xl font-bold tracking-tight ${
                              isFeatured ? 'text-white' : 'text-[#071638]'
                            }`}
                          >
                            {pkg.name}
                          </h3>
                          {isFeatured && (
                            <span className="text-xs font-semibold tracking-wide text-[#16C8F5] uppercase">
                              Featured
                            </span>
                          )}
                        </div>

                        <p
                          className={`mt-1.5 text-sm font-medium ${
                            isFeatured ? 'text-slate-300' : 'text-[#64708A]'
                          }`}
                        >
                          {pkg.subtitle}
                        </p>

                        <div
                          className={`mt-6 border-y py-5 ${
                            isFeatured ? 'border-white/15' : 'border-[#E4EAF5]'
                          }`}
                        >
                          <p
                            className={`text-xs font-medium ${
                              isFeatured ? 'text-slate-300' : 'text-[#64708A]'
                            }`}
                          >
                            Starting Price
                          </p>
                          <p
                            className={`font-display mt-1 text-3xl font-extrabold tracking-tight tabular-nums ${
                              isFeatured ? 'text-white' : 'text-[#071638]'
                            }`}
                          >
                            <CountUpNumber
                              target={pkg.numericPrice}
                              prefix="PKR "
                              formatLocale
                              durationMs={800}
                            />
                          </p>
                        </div>

                        <ul className="mt-6 space-y-3">
                          {pkg.includes.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm"
                            >
                              <Check
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isFeatured
                                    ? 'text-[#16C8F5]'
                                    : 'text-[#176BFF]'
                                }`}
                                aria-hidden="true"
                              />
                              <span
                                className={
                                  isFeatured
                                    ? 'text-slate-200'
                                    : 'text-[#101B3C]'
                                }
                              >
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        style={
                          prefersReduced
                            ? undefined
                            : { transform: 'translateZ(22px)' }
                        }
                        className="mt-8"
                      >
                        <motion.a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={
                            prefersReduced ? undefined : { scale: 1.02 }
                          }
                          whileTap={
                            prefersReduced ? undefined : { scale: 0.97 }
                          }
                          transition={{ duration: 0.16, ease: AGENCY_EASE }}
                          className={`group/btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF] ${
                            isFeatured
                              ? 'brand-gradient text-white shadow-md shadow-[#176BFF]/25 hover:opacity-95'
                              : 'border border-[#E4EAF5] bg-white text-[#071638] hover:border-[#176BFF] hover:text-[#176BFF]'
                          }`}
                        >
                          <span>Inquire on WhatsApp</span>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </motion.a>
                      </div>
                    </article>
                  </div>
                </TiltCard>
              </Perspective3DReveal>
            );
          })}
        </div>

        {/* Introductory Pricing Disclaimer */}
        <ScrollReveal delay={0.12}>
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E4EAF5] bg-[#F7F9FF] px-5 py-4 text-sm text-[#64708A]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#176BFF]"
              aria-hidden="true"
            />
            <p>{PRICING_DISCLAIMER}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
