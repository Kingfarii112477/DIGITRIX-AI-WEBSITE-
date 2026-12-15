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
  return (
    <section
      id="services"
      className="border-y border-[#E4EAF5] bg-[#F7F9FF] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#176BFF] uppercase">
            Our Services
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#071638]">
            Digital Capabilities Built for Real Business Growth
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#64708A]">
            From brand identity and AI-assisted video production to responsive
            websites and business workflows, every service is structured for clarity
            and measurable execution.
          </p>
        </div>

        {/* Asymmetric Bento Grid: 2 Featured Top Cards + 3 Structured Bottom Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-6">
          {SERVICES.map((service, index) => {
            const isTopRow = index < 2;
            const colSpanClass = isTopRow ? 'md:col-span-3' : 'md:col-span-2';
            const whatsappHref = buildWhatsAppUrl(service.whatsappMessage);

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-2xl border border-[#E4EAF5] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#176BFF]/35 sm:p-7 ${colSpanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="brand-gradient-subtle flex h-11 w-11 items-center justify-center rounded-xl text-[#176BFF] transition-colors duration-200 group-hover:bg-[#176BFF] group-hover:text-white">
                      <ServiceIcon iconKey={service.iconKey} />
                    </div>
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

                <div className="mt-7 border-t border-[#E4EAF5] pt-5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-between rounded-lg border border-[#E4EAF5] bg-[#F7F9FF] px-4 py-2 text-sm font-semibold text-[#071638] transition-colors duration-150 hover:border-[#176BFF] hover:bg-[#176BFF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                  >
                    <span>Inquire About {service.shortTitle}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
