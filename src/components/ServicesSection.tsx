import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Cpu,
  Globe,
  Palette,
  Share2,
  Video,
} from 'lucide-react';
import { SERVICES, type ServiceItem, buildWhatsAppUrl } from '../data/agencyData';
import {
  AGENCY_EASE,
  ParallaxLayer,
  Perspective3DReveal,
  TiltCard,
} from './motion/MotionPrimitives';

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const iconClass = 'h-5 w-5';
  switch (iconKey) {
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'video':
      return <Video className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'share':
      return <Share2 className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative overflow-hidden border-y border-[#E4EAF5] bg-[#F7F9FF] py-20 lg:py-24"
    >
      {/* Multi-Speed Scroll Parallax Ambient Gradient Layers */}
      <ParallaxLayer
        targetRef={sectionRef}
        yRange={[-55, 55]}
        className="pointer-events-none absolute -left-24 top-20"
      >
        <div className="h-96 w-96 rounded-full bg-[#16C8F5]/11 blur-3xl" />
      </ParallaxLayer>
      <ParallaxLayer
        targetRef={sectionRef}
        yRange={[55, -55]}
        className="pointer-events-none absolute -right-24 bottom-12"
      >
        <div className="h-96 w-96 rounded-full bg-[#7546EF]/11 blur-3xl" />
      </ParallaxLayer>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Perspective3DReveal direction="flip" className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#176BFF] uppercase">
            Our Services
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#071638]">
            Digital Capabilities Built for Real Business Growth
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#64708A]">
            From brand identity and AI-assisted video production to responsive
            websites and business workflows, every service is structured for
            clarity and measurable execution.
          </p>
        </Perspective3DReveal>

        {/* Choreographed 3D Perspective Reveal Bento Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-6">
          {SERVICES.map((service, index) => {
            const isTopRow = index < 2;
            const colSpanClass = isTopRow ? 'md:col-span-3' : 'md:col-span-2';
            const revealDirection =
              index === 0 ? 'left' : index === 1 ? 'right' : 'flip';
            const whatsappHref = buildWhatsAppUrl(service.whatsappMessage);

            return (
              <Perspective3DReveal
                key={service.id}
                direction={revealDirection}
                delay={index * 0.08}
                className={`flex ${colSpanClass}`}
              >
                <TiltCard
                  maxTilt={6}
                  glowColor="rgba(23, 107, 255, 0.14)"
                  className="flex w-full rounded-2xl"
                >
                  <article
                    style={{ transformStyle: 'preserve-3d' }}
                    className="group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4EAF5] bg-white p-6 transition-all duration-200 hover:border-[#176BFF]/55 hover:shadow-xl hover:shadow-[#176BFF]/10 sm:p-7"
                  >
                    <div
                      aria-hidden="true"
                      className="brand-gradient pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    />

                    <div
                      style={
                        prefersReduced
                          ? undefined
                          : { transform: 'translateZ(18px)' }
                      }
                    >
                      <div className="flex items-center justify-between gap-4">
                        <motion.div
                          whileHover={
                            prefersReduced
                              ? undefined
                              : { rotate: 8, scale: 1.08 }
                          }
                          transition={{ duration: 0.2, ease: AGENCY_EASE }}
                          className="brand-gradient-subtle flex h-11 w-11 items-center justify-center rounded-xl text-[#176BFF] transition-colors duration-200 group-hover:bg-[#176BFF] group-hover:text-white"
                        >
                          <ServiceIcon iconKey={service.iconKey} />
                        </motion.div>
                        <span className="font-display text-sm font-bold text-[#64708A] tabular-nums">
                          {service.number}
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-[#071638]">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#64708A]">
                        {service.description}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-[#E4EAF5] pt-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-[#101B3C]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#176BFF]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      style={
                        prefersReduced
                          ? undefined
                          : { transform: 'translateZ(20px)' }
                      }
                      className="mt-7 border-t border-[#E4EAF5] pt-5"
                    >
                      <motion.a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={prefersReduced ? undefined : { scale: 0.975 }}
                        className="group/btn inline-flex min-h-[42px] w-full items-center justify-between rounded-lg border border-[#E4EAF5] bg-[#F7F9FF] px-4 py-2 text-sm font-semibold text-[#071638] transition-colors duration-150 hover:border-[#176BFF] hover:bg-[#176BFF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                      >
                        <span>Inquire About {service.shortTitle}</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </motion.a>
                    </div>
                  </article>
                </TiltCard>
              </Perspective3DReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
