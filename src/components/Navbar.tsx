import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS, buildWhatsAppUrl } from '../data/agencyData';
import { AGENCY_EASE, MagneticWrapper } from './motion/MotionPrimitives';

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#home');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const getStartedUrl = buildWhatsAppUrl(
    'Hello DIGITRIX AI, I would like to get started and discuss a project.'
  );

  return (
    <motion.header
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.55, ease: AGENCY_EASE }}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#071638]/92 text-white shadow-lg shadow-[#071638]/12 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent text-[#071638]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Lockup (Official Logo preserved untouched + single-line wordmark) */}
        <motion.a
          href="#home"
          whileHover={prefersReduced ? undefined : { scale: 1.02 }}
          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.18, ease: AGENCY_EASE }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176BFF]"
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg p-1 transition-colors duration-300 ${
              scrolled ? 'bg-white shadow-xs' : 'bg-white/90 ring-1 ring-[#E4EAF5]'
            }`}
          >
            <img
              src={BRAND.logoUrl}
              alt="DIGITRIX AI Logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span
            className={`font-display text-lg font-bold tracking-tight whitespace-nowrap transition-colors duration-300 ${
              scrolled ? 'text-white' : 'text-[#071638]'
            }`}
          >
            {BRAND.name}
          </span>
        </motion.a>

        {/* Zone 2: Clean Single-Line Navigation Links with Active Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`group relative py-1.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176BFF] ${
                  scrolled
                    ? isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                    : isActive
                      ? 'text-[#071638]'
                      : 'text-[#64708A] hover:text-[#071638]'
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full ${
                      scrolled ? 'bg-[#16C8F5]' : 'bg-[#176BFF]'
                    }`}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-200 group-hover:scale-x-100 ${
                      scrolled ? 'bg-[#16C8F5]/70' : 'bg-[#176BFF]/70'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <MagneticWrapper className="hidden sm:inline-block">
            <motion.a
              href={getStartedUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={{ duration: 0.16, ease: AGENCY_EASE }}
              className="brand-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#176BFF]/25 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
            >
              <span>Get Started</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </MagneticWrapper>

          <button
            type="button"
            aria-label={
              isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={isMobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF] lg:hidden ${
              scrolled
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/15'
                : 'border-[#E4EAF5] bg-white text-[#071638] hover:bg-[#F7F9FF]'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMobileOpen ? (
                <motion.span
                  key="close"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.16 }}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.16 }}
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, y: -8 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: AGENCY_EASE }}
            className={`border-t px-4 pb-6 pt-3 shadow-xl lg:hidden ${
              scrolled
                ? 'border-white/10 bg-[#071638] text-white'
                : 'border-[#E4EAF5] bg-white text-[#101B3C]'
            }`}
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.22,
                      delay: prefersReduced ? 0 : index * 0.035,
                      ease: AGENCY_EASE,
                    }}
                    onClick={() => setIsMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base font-medium transition-colors ${
                      scrolled
                        ? isActive
                          ? 'bg-white/10 text-[#16C8F5]'
                          : 'text-slate-200 hover:bg-white/5 hover:text-white'
                        : isActive
                          ? 'bg-[#F7F9FF] text-[#176BFF]'
                          : 'text-[#101B3C] hover:bg-[#F7F9FF] hover:text-[#176BFF]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </motion.a>
                );
              })}
            </nav>
            <div
              className={`mt-4 border-t pt-4 ${
                scrolled ? 'border-white/10' : 'border-[#E4EAF5]'
              }`}
            >
              <a
                href={getStartedUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileOpen(false)}
                className="brand-gradient flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
              >
                <span>Get Started on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
