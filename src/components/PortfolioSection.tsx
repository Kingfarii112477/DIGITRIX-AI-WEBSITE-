import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Eye, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
  buildWhatsAppUrl,
} from '../data/agencyData';
import { ImageWithFallback } from './ImageWithFallback';
import {
  AGENCY_EASE,
  DepthImageReveal,
  ParallaxLayer,
  Perspective3DReveal,
  TiltCard,
} from './motion/MotionPrimitives';

function BrandSpecimenVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#071638] via-[#0A2C75] to-[#176BFF] p-6 text-white">
      <div className="flex items-center justify-between text-xs text-white/75">
        <span className="font-display font-semibold tracking-wider uppercase">
          Brand Architecture
        </span>
        <span className="tabular-nums">Grid 12 · 01</span>
      </div>

      <div className="my-auto py-4">
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 48 48"
            className="h-11 w-11 shrink-0"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="44"
              height="44"
              rx="10"
              fill="rgba(255,255,255,0.1)"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.5"
            />
            <path
              d="M14 14H25C30.5228 14 35 18.4772 35 24C35 29.5228 30.5228 34 25 34H14V14Z"
              stroke="#16C8F5"
              strokeWidth="2.5"
              fill="none"
            />
            <circle cx="24" cy="24" r="3.5" fill="#FFFFFF" />
          </svg>
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              MERIDIAN STUDIO
            </p>
            <p className="text-xs text-white/75">
              Typography · Color Tokens · Grid System
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <div className="h-7 rounded-md bg-[#071638] ring-1 ring-white/20" />
        <div className="h-7 rounded-md bg-[#176BFF] ring-1 ring-white/20" />
        <div className="h-7 rounded-md bg-[#16C8F5] ring-1 ring-white/20" />
        <div className="h-7 rounded-md bg-[#F7F9FF] ring-1 ring-white/20" />
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  const filteredItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative overflow-hidden bg-white py-20 lg:py-24"
    >
      {/* Subtle Scroll Parallax Ambient Lighting */}
      <ParallaxLayer
        targetRef={sectionRef}
        yRange={[-45, 45]}
        className="pointer-events-none absolute -right-24 top-24"
      >
        <div className="h-80 w-80 rounded-full bg-[#176BFF]/6 blur-3xl" />
      </ParallaxLayer>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Perspective3DReveal direction="flip" className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#176BFF] uppercase">
            Portfolio Showcase
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#071638]">
            Our Creative Work
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64708A]">
            Selected demonstration concepts showcasing our design, AI video
            production, website engineering, and digital solution capabilities.
          </p>
        </Perspective3DReveal>

        {/* Category Filter Tabs with Sliding Active Background */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-8 flex flex-wrap gap-1.5 rounded-xl border border-[#E4EAF5] bg-[#F7F9FF] p-1.5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`relative min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF] sm:text-sm ${
                  isSelected
                    ? 'text-[#071638]'
                    : 'text-[#64708A] hover:text-[#071638]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="portfolio-filter-active"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-white shadow-xs ring-1 ring-[#E4EAF5]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Animated Portfolio Gallery */}
        <motion.div
          layout={!prefersReduced}
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((project, index) => (
              <motion.div
                key={project.id}
                layout={!prefersReduced}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.93, rotateX: 14, y: 24 }
                }
                animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94, rotateX: -8, y: 12 }
                }
                transition={{
                  duration: prefersReduced ? 0 : 0.56,
                  delay: prefersReduced ? 0 : index * 0.06,
                  ease: AGENCY_EASE,
                }}
                style={{ transformPerspective: 1050 }}
                className="flex"
              >
                <TiltCard
                  maxTilt={5.5}
                  glowColor="rgba(23, 107, 255, 0.13)"
                  className="flex w-full rounded-2xl"
                >
                  <article
                    style={{ transformStyle: 'preserve-3d' }}
                    className="group flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4EAF5] bg-white transition-all duration-200 hover:border-[#176BFF]/45 hover:shadow-xl hover:shadow-[#071638]/8"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Preview ${project.title}`}
                        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F7F9FF] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#176BFF]"
                      >
                        <DepthImageReveal
                          delay={index * 0.05}
                          className="h-full w-full"
                        >
                          {project.visualType === 'brand-specimen' ? (
                            <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05]">
                              <BrandSpecimenVisual />
                            </div>
                          ) : (
                            <ImageWithFallback
                              src={project.imageUrl}
                              alt={`${project.title} — ${project.category} demonstration preview`}
                              fallbackTitle={project.title}
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                            />
                          )}
                        </DepthImageReveal>

                        {/* Hover Scrim Overlay */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#071638]/75 via-[#071638]/20 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        >
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                            <Eye className="h-3.5 w-3.5 text-[#16C8F5]" />
                            <span>Open Concept Preview</span>
                          </span>
                        </div>
                      </button>

                      <div
                        style={
                          prefersReduced
                            ? undefined
                            : { transform: 'translateZ(14px)' }
                        }
                        className="p-6"
                      >
                        <div className="flex items-center gap-2 text-xs font-medium text-[#64708A]">
                          <span className="font-semibold text-[#176BFF]">
                            {project.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.conceptLabel}</span>
                        </div>

                        <h3 className="font-display mt-2.5 text-lg font-bold tracking-tight text-[#071638]">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#64708A]">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div
                      style={
                        prefersReduced
                          ? undefined
                          : { transform: 'translateZ(16px)' }
                      }
                      className="border-t border-[#E4EAF5] px-6 py-4"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[36px] items-center gap-2 text-sm font-semibold text-[#071638] transition-colors hover:text-[#176BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                      >
                        <Eye
                          className="h-4 w-4 text-[#176BFF]"
                          aria-hidden="true"
                        />
                        <span>Preview Concept</span>
                      </button>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Smooth 3D Animated Project Preview Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071638]/72 p-4 backdrop-blur-xs"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.9, rotateX: 12, y: 22 }
              }
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, rotateX: -8, y: 12 }
              }
              transition={{ duration: 0.32, ease: AGENCY_EASE }}
              style={{ transformPerspective: 1200 }}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E4EAF5] bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#E4EAF5] px-6 py-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#64708A]">
                  <span className="font-semibold text-[#176BFF]">
                    {activeProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.conceptLabel}</span>
                </div>
                <button
                  type="button"
                  aria-label="Close concept preview"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4EAF5] text-[#101B3C] transition-colors hover:bg-[#F7F9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#F7F9FF]">
                {activeProject.visualType === 'brand-specimen' ? (
                  <BrandSpecimenVisual />
                ) : (
                  <ImageWithFallback
                    src={activeProject.imageUrl}
                    alt={`${activeProject.title} full concept preview`}
                    fallbackTitle={activeProject.title}
                    lazy={false}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="portfolio-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-[#071638]"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#64708A]">
                  {activeProject.fullDescription}
                </p>

                <div className="mt-6 border-t border-[#E4EAF5] pt-5">
                  <p className="text-xs font-semibold tracking-wider text-[#071638] uppercase">
                    Included Scope Highlights
                  </p>
                  <ul className="mt-3 space-y-2">
                    {activeProject.scopeHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2.5 text-sm text-[#101B3C]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#176BFF]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#E4EAF5] pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="min-h-[42px] rounded-lg border border-[#E4EAF5] px-4 py-2 text-sm font-semibold text-[#101B3C] transition-colors hover:bg-[#F7F9FF]"
                  >
                    Close
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello DIGITRIX AI, I saw your "${activeProject.title}" demonstration concept (${activeProject.category}) and would like to discuss a similar project.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-gradient inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <span>Request Similar Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
