import { MapPin, Phone } from 'lucide-react';
import {
  BRAND,
  NAV_LINKS,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/agencyData';

export function Footer() {
  return (
    <footer className="bg-[#071638] text-slate-300">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16C8F5]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                <img
                  src={BRAND.logoUrl}
                  alt="DIGITRIX AI Logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {BRAND.name}
              </span>
            </a>

            <p className="mt-4 font-display text-sm font-semibold text-[#16C8F5]">
              {BRAND.tagline}
            </p>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-300">
              An AI-powered digital agency providing creative design, AI video
              production, website development, and intelligent digital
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
                    className="text-slate-300 transition-colors hover:text-white"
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
                    className="text-slate-300 transition-colors hover:text-white"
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

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 DIGITRIX AI. All Rights Reserved.</p>
          <p>
            Founder &amp; CEO: {BRAND.founder}
          </p>
        </div>
      </div>
    </footer>
  );
}
