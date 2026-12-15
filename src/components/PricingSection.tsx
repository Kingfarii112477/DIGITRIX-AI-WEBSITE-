import { ArrowUpRight, Check, Info } from 'lucide-react';
import {
  PRICING_DISCLAIMER,
  PRICING_PACKAGES,
  buildWhatsAppUrl,
} from '../data/agencyData';

export function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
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
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);
            const whatsappHref = buildWhatsAppUrl(pkg.whatsappMessage);

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-7 ${
                  isFeatured
                    ? 'border-2 border-[#176BFF] bg-[#071638] text-white shadow-md'
                    : 'border border-[#E4EAF5] bg-[#F7F9FF] text-[#101B3C]'
                }`}
              >
                <div>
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
                      {pkg.price}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? 'text-[#16C8F5]' : 'text-[#176BFF]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            isFeatured ? 'text-slate-200' : 'text-[#101B3C]'
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF] ${
                      isFeatured
                        ? 'brand-gradient text-white hover:opacity-95'
                        : 'border border-[#E4EAF5] bg-white text-[#071638] hover:border-[#176BFF] hover:text-[#176BFF]'
                    }`}
                  >
                    <span>Inquire on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Introductory Pricing Disclaimer */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E4EAF5] bg-[#F7F9FF] px-5 py-4 text-sm text-[#64708A]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#176BFF]"
            aria-hidden="true"
          />
          <p>{PRICING_DISCLAIMER}</p>
        </div>
      </div>
    </section>
  );
}
