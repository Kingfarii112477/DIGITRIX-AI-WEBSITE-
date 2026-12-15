import { ArrowRight, MessageSquare } from 'lucide-react';
import { BRAND } from '../data/agencyData';
import { ImageWithFallback } from './ImageWithFallback';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E4EAF5] bg-[#F7F9FF]"
    >
      {/* Subtle Blue-Purple Ambient Architectural Glows */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#176BFF]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-[340px] w-[340px] rounded-full bg-[#7546EF]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            {/* Official Logo & Brand Tagline Lockup */}
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#E4EAF5] bg-white p-2 shadow-xs">
                <img
                  src={BRAND.logoUrl}
                  alt="DIGITRIX AI Official Emblem"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-sm font-bold tracking-wide text-[#071638]">
                  {BRAND.name}
                </p>
                <p className="text-sm font-medium text-[#64708A]">
                  {BRAND.tagline}
                </p>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#071638]">
              YOUR VISION.
              <span className="brand-text-gradient mt-1 block">
                POWERED BY AI.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#64708A] sm:text-lg">
              We transform ideas into powerful digital experiences through creative
              design, intelligent technology, and AI-powered solutions.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="brand-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#E4EAF5] bg-white px-6 py-3 text-sm font-semibold text-[#101B3C] transition-colors duration-150 hover:border-[#176BFF]/40 hover:text-[#176BFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
              >
                <MessageSquare className="h-4 w-4 text-[#176BFF]" aria-hidden="true" />
                <span>Contact Us</span>
              </a>
            </div>

            {/* Quiet Unboxed Agency Positioning Line */}
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E4EAF5] pt-6 text-xs font-medium text-[#64708A] sm:text-sm">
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
            </div>
          </div>

          {/* Right Visual Showcase Column */}
          <div className="flex lg:col-span-6">
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4EAF5] bg-white p-3 shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F7F9FF] lg:h-full lg:aspect-auto lg:min-h-[400px]">
                <ImageWithFallback
                  src={BRAND.heroVisualUrl}
                  alt="Abstract 3D architectural glass and cobalt digital sculpture representing DIGITRIX AI intelligent technology"
                  fallbackTitle="DIGITRIX AI Digital Architecture"
                  lazy={false}
                  className="h-full w-full object-cover"
                />

                {/* Subtle Glassmorphic Identity Overlay */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-xl border border-white/60 bg-white/85 px-4 py-3 backdrop-blur-md">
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
