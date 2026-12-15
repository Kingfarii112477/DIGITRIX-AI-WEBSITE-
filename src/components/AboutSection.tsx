import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { BRAND, PRICING_PACKAGES, SERVICES, WHY_CHOOSE_ITEMS, buildWhatsAppUrl } from '../data/agencyData';
import {
  AGENCY_EASE,
  CountUpNumber,
  ParallaxLayer,
  Perspective3DReveal,
  StaggerGroup,
  StaggerItem,
  TiltCard,
} from './motion/MotionPrimitives';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  const founderWhatsAppUrl = buildWhatsAppUrl(
    'Hello Muhammad Farooq, I would like to connect regarding DIGITRIX AI digital services.'
  );

  useEffect(() => {
    const container = videoContainerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    const tryPlay = () => {
      video.muted = true;
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    tryPlay();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tryPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    window.addEventListener('touchstart', tryPlay, { passive: true, once: true });
    window.addEventListener('pointerdown', tryPlay, { passive: true, once: true });

    return () => {
      observer.disconnect();
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('pointerdown', tryPlay);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-white py-20 lg:py-24"
    >
      {/* Multi-Speed Scroll Parallax Ambient Backdrop */}
      <ParallaxLayer
        targetRef={sectionRef}
        yRange={[-48, 48]}
        rotateRange={[-16, 16]}
        className="pointer-events-none absolute -right-24 top-12"
      >
        <div className="h-80 w-80 rounded-full bg-[#176BFF]/7 blur-3xl" />
      </ParallaxLayer>

      <ParallaxLayer
        targetRef={sectionRef}
        yRange={[36, -36]}
        rotateRange={[0, 28]}
        className="pointer-events-none absolute -left-20 bottom-10 hidden lg:block"
      >
        <div className="h-36 w-36 rounded-3xl border border-[#7546EF]/15 bg-[#F7F9FF]/60" />
      </ParallaxLayer>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Agency Mission Copy with 3D Perspective Reveal */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <Perspective3DReveal direction="left">
              <p className="text-xs font-semibold tracking-wider text-[#176BFF] uppercase">
                About DIGITRIX AI
              </p>
              <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#071638]">
                Innovative Solutions for a Smarter Tomorrow.
              </h2>
            </Perspective3DReveal>

            <StaggerGroup
              staggerDelay={0.1}
              className="mt-6 space-y-5 text-base leading-relaxed text-[#64708A] sm:text-[17px]"
            >
              <StaggerItem>
                <p>
                  DIGITRIX AI is an AI-powered digital agency focused on helping
                  businesses establish, improve, and grow their digital presence.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p>
                  We combine creativity, modern technology, and intelligent
                  AI-assisted workflows to deliver digital solutions tailored to
                  business needs.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p className="font-medium text-[#101B3C]">
                  Our mission is to make professional digital services accessible,
                  effective, and affordable.
                </p>
              </StaggerItem>
            </StaggerGroup>

            {/* Real Scope & Structure Counters with 3D Cards */}
            <StaggerGroup
              staggerDelay={0.09}
              className="mt-9 grid grid-cols-3 gap-4 border-t border-[#E4EAF5] pt-7"
            >
              <StaggerItem>
                <TiltCard maxTilt={5} className="rounded-xl">
                  <div className="rounded-xl border border-[#E4EAF5] bg-[#F7F9FF] p-4 transition-colors duration-200 hover:border-[#176BFF]/45">
                    <p className="font-display text-2xl font-extrabold text-[#071638] sm:text-3xl">
                      <CountUpNumber target={SERVICES.length} padZero={2} />
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#64708A] sm:text-sm">
                      Core Services
                    </p>
                  </div>
                </TiltCard>
              </StaggerItem>
              <StaggerItem>
                <TiltCard maxTilt={5} className="rounded-xl">
                  <div className="rounded-xl border border-[#E4EAF5] bg-[#F7F9FF] p-4 transition-colors duration-200 hover:border-[#176BFF]/45">
                    <p className="font-display text-2xl font-extrabold text-[#071638] sm:text-3xl">
                      <CountUpNumber target={PRICING_PACKAGES.length} padZero={2} />
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#64708A] sm:text-sm">
                      Service Packages
                    </p>
                  </div>
                </TiltCard>
              </StaggerItem>
              <StaggerItem>
                <TiltCard maxTilt={5} className="rounded-xl">
                  <div className="rounded-xl border border-[#E4EAF5] bg-[#F7F9FF] p-4 transition-colors duration-200 hover:border-[#176BFF]/45">
                    <p className="font-display text-2xl font-extrabold text-[#071638] sm:text-3xl">
                      <CountUpNumber target={WHY_CHOOSE_ITEMS.length} padZero={2} />
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#64708A] sm:text-sm">
                      Agency Principles
                    </p>
                  </div>
                </TiltCard>
              </StaggerItem>
            </StaggerGroup>
          </div>

          {/* Right Column: Digital Intelligence Core Visual + Founder & CEO Executive Card */}
          <Perspective3DReveal
            direction="right"
            delay={0.12}
            className="lg:col-span-5"
          >
            <TiltCard
              maxTilt={5.5}
              glowColor="rgba(117, 70, 239, 0.14)"
              className="h-full rounded-2xl"
            >
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4EAF5] bg-[#F7F9FF] p-5 shadow-xs transition-shadow duration-200 hover:shadow-lg hover:shadow-[#071638]/6 sm:p-6">
                <div className="relative">
                  {/* Official DIGITRIX AI Brand Animation Video */}
                  <div
                    ref={videoContainerRef}
                    className="relative mb-6 aspect-video w-full overflow-hidden rounded-xl border border-[#1E293B]/60 bg-[#0B1020] shadow-sm"
                  >
                    <video
                      ref={videoRef}
                      poster={BRAND.aboutVideoPosterUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      aria-label="DIGITRIX AI brand animation showcasing official logo, tagline Your Vision. Powered by AI., and core digital services"
                      className="h-full w-full object-contain"
                    >
                      <source src={BRAND.aboutVideoUrl} type="video/mp4" />
                    </video>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-b border-[#E4EAF5] pb-5">
                    <div className="flex items-center gap-4">
                      <motion.div
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { scale: 0.85, rotateY: -20, opacity: 0 }
                        }
                        whileInView={{ scale: 1, rotateY: 0, opacity: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.58, ease: AGENCY_EASE }}
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#E4EAF5] bg-white p-2 shadow-xs"
                      >
                        <img
                          src={BRAND.logoUrl}
                          alt="DIGITRIX AI Official Logo"
                          className="h-full w-full object-contain"
                        />
                      </motion.div>
                      <div>
                        <p className="text-xs font-medium text-[#64708A]">
                          Leadership
                        </p>
                        <h3 className="font-display text-xl font-bold text-[#071638]">
                          {BRAND.founder}
                        </h3>
                        <p className="text-sm font-semibold text-[#176BFF]">
                          {BRAND.founderRole}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-[#64708A]">
                    <div className="flex items-center gap-3">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[#0A2C75]"
                        aria-hidden="true"
                      />
                      <span>{BRAND.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone
                        className="h-4 w-4 shrink-0 text-[#0A2C75]"
                        aria-hidden="true"
                      />
                      <a
                        href={BRAND.phoneHref}
                        className="font-medium text-[#101B3C] tabular-nums transition-colors hover:text-[#176BFF]"
                      >
                        Call &amp; WhatsApp: {BRAND.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  style={
                    prefersReduced ? undefined : { transform: 'translateZ(20px)' }
                  }
                  className="relative mt-6 border-t border-[#E4EAF5] pt-5"
                >
                  <motion.a
                    href={founderWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                    transition={{ duration: 0.16, ease: AGENCY_EASE }}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#E4EAF5] bg-white px-5 py-2.5 text-sm font-semibold text-[#071638] transition-colors duration-150 hover:border-[#176BFF] hover:text-[#176BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                  >
                    <span>Connect via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </motion.a>
                </div>
              </div>
            </TiltCard>
          </Perspective3DReveal>
        </div>
      </div>
    </section>
  );
}
