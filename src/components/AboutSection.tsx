import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/agencyData';

export function AboutSection() {
  const founderWhatsAppUrl = buildWhatsAppUrl(
    'Hello Muhammad Farooq, I would like to connect regarding DIGITRIX AI digital services.'
  );

  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Agency Mission Copy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#176BFF] uppercase">
              About DIGITRIX AI
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#071638]">
              Innovative Solutions for a Smarter Tomorrow.
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#64708A] sm:text-[17px]">
              <p>
                DIGITRIX AI is an AI-powered digital agency focused on helping
                businesses establish, improve, and grow their digital presence.
              </p>
              <p>
                We combine creativity, modern technology, and intelligent
                AI-assisted workflows to deliver digital solutions tailored to
                business needs.
              </p>
              <p className="font-medium text-[#101B3C]">
                Our mission is to make professional digital services accessible,
                effective, and affordable.
              </p>
            </div>
          </div>

          {/* Founder & CEO Executive Profile Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E4EAF5] bg-[#F7F9FF] p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#E4EAF5] pb-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#E4EAF5] bg-white p-2.5">
                      <img
                        src={BRAND.logoUrl}
                        alt="DIGITRIX AI Official Logo"
                        className="h-full w-full object-contain"
                      />
                    </div>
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

                <div className="mt-6 space-y-3.5 text-sm text-[#64708A]">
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

              <div className="mt-8 border-t border-[#E4EAF5] pt-6">
                <a
                  href={founderWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#E4EAF5] bg-white px-5 py-2.5 text-sm font-semibold text-[#071638] transition-colors duration-150 hover:border-[#176BFF] hover:text-[#176BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                >
                  <span>Connect via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
