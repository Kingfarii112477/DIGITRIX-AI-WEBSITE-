import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MapPin, Phone } from 'lucide-react';
import {
  BRAND,
  NAV_LINKS,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/agencyData';
import {
  AGENCY_EASE,
  ParallaxLayer,
  Perspective3DReveal,
} from './motion/MotionPrimitives';

const FOOTER_PARTICLES = [
  { id: 'fp1', top: '18%', left: '14%', size: 'h-1.5 w-1.5', color: 'bg-[#16C8F5]', delay: '0s' },
  { id: 'fp2', top: '34%', right: '18%', size: 'h-2 w-2', color: 'bg-[#7546EF]', delay: '1.5s', desktopOnly: true },
  { id: 'fp3', bottom: '28%', left: '48%', size: 'h-1.5 w-1.5', color: 'bg-[#176BFF]', delay: '2.4s' },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#0B1020] text-slate-300"
    >
      {/* Extracted Footer Neural Wave Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={BRAND.footerBackgroundUrl}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-bottom opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1020] via-[#0B1020]/75 to-[#0B1020]/45" />
      </div>

      {/* Scroll-Driven Parallax Ambient Lighting */}
      <ParallaxLayer
        targetRef={footerRef}
        yRange={[-30, 20]}
        className="pointer-events-none absolute -top-24 left-1/4"
      >
        <div className="h-72 w-72 rounded-full bg-[#4263EB]/14 blur-3xl" />
      </ParallaxLayer>
      <ParallaxLayer
        targetRef={footerRef}
        yRange={[25, -25]}
        className="pointer-events-none absolute -bottom-24 right-12"
      >
        <div className="h-72 w-72 rounded-full bg-[#7546EF]/14 blur-3xl" />
      </ParallaxLayer>

      {/* Lightweight Ambient Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FOOTER_PARTICLES.map((particle) => (
          <span
            key={particle.id}
            style={{
              top: particle.top,
              left: particle.left,
              right: particle.right,
              bottom: particle.bottom,
              animationDelay: particle.delay,
            }}
            className={`animate-particle absolute rounded-full opacity-40 ${particle.size} ${particle.color} ${
              particle.desktopOnly ? 'hidden sm:block' : 'block'
            }`}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <Perspective3DReveal direction="flip">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <motion.a
                href="#home"
                whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                transition={{ duration: 0.18, ease: AGENCY_EASE }}
                className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16C8F5]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                  <img
                    src={BRAND.logoUrl}
                    alt="DIGITRIX AI Logo"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="font-display text-xl font-bold tracking-tight text-white">
                  {BRAND.name}
                </span>
              </motion.a>

              <p className="mt-4 font-display text-sm font-semibold text-[#16C8F5]">
                {BRAND.tagline}
              </p>

              <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-300">
                An AI-powered digital agency providing creative design, AI
                video production, website development, and intelligent digital
                solutions.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-block text-slate-300 transition-all duration-150 hover:translate-x-1 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className="inline-block text-slate-300 transition-all duration-150 hover:translate-x-1 hover:text-white"
                    >
                      {service.shortTitle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Official Contact */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#16C8F5]"
                    aria-hidden="true"
                  />
                  <a
                    href={buildWhatsAppUrl(
                      'Hello DIGITRIX AI, I would like to discuss a project.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums text-white transition-colors hover:text-[#16C8F5]"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#16C8F5]"
                    aria-hidden="true"
                  />
                  <span>{BRAND.shortLocation}</span>
                </li>
              </ul>
            </div>
          </div>
        </Perspective3DReveal>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 DIGITRIX AI. All Rights Reserved.</p>
          <p>Founder &amp; CEO: {BRAND.founder}</p>
        </div>
      </div>
    </footer>
  );
}
