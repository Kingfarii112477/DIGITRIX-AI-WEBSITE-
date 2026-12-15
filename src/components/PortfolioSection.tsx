import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Layers,
  X,
} from 'lucide-react';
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

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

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

  const activeIndex = activeProject
    ? filteredItems.findIndex((item) => item.id === activeProject.id)
    : -1;

  const openPreview = useCallback(
    (project: PortfolioItem, trigger?: HTMLElement | null) => {
      lastFocusedRef.current =
        trigger ?? (document.activeElement as HTMLElement | null);
      setActiveProject(project);
    },
    []
  );

  const closePreview = useCallback(() => {
    setActiveProject(null);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  const stepPreview = useCallback(
    (direction: -1 | 1) => {
      if (!activeProject || filteredItems.length <= 1) return;
      const currentIdx = filteredItems.findIndex(
        (item) => item.id === activeProject.id
      );
      if (currentIdx === -1) return;
      const nextIdx =
        (currentIdx + direction + filteredItems.length) % filteredItems.length;
      setActiveProject(filteredItems[nextIdx]);
    },
    [activeProject, filteredItems]
  );

  useEffect(() => {
    if (!activeProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePreview();
      } else if (event.key === 'ArrowRight') {
        stepPreview(1);
      } else if (event.key === 'ArrowLeft') {
        stepPreview(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject, closePreview, stepPreview]);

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
            const categoryCount =
              category === 'All'
                ? PORTFOLIO_ITEMS.length
                : PORTFOLIO_ITEMS.filter((item) => item.category === category)
                    .length;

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
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{category}</span>
                  <span
                    className={`tabular-nums text-[11px] font-medium ${
                      isSelected ? 'text-[#176BFF]' : 'text-[#64708A]/75'
                    }`}
                  >
                    {categoryCount}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* 3D Animated Portfolio Gallery or Empty State */}
        {filteredItems.length === 0 ? (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.35, ease: AGENCY_EASE }}
            className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-[#E4EAF5] bg-[#F7F9FF] px-6 py-14 text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E4EAF5] bg-white text-[#176BFF] shadow-xs">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-4 text-lg font-bold text-[#071638]">
              {selectedCategory} Concepts Coming Soon
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#64708A]">
              Standalone {selectedCategory} demonstration boards are currently in
              curation. Print collateral, stationery suites, and campaign
              graphics are featured inside our Branding and Social Media
              showcases.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="min-h-[42px] rounded-lg border border-[#E4EAF5] bg-white px-5 py-2 text-sm font-semibold text-[#071638] transition-colors hover:border-[#176BFF]/40 hover:text-[#176BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
              >
                View All {PORTFOLIO_ITEMS.length} Concepts
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hello DIGITRIX AI, I would like to discuss custom ${selectedCategory} work for my brand.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-gradient inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
              >
                <span>Request {selectedCategory}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        ) : (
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
                      : { opacity: 0, scale: 0.94, rotateX: 12, y: 22 }
                  }
                  animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95, rotateX: -6, y: 10 }
                  }
                  transition={{
                    duration: prefersReduced ? 0 : 0.48,
                    delay: prefersReduced ? 0 : Math.min(index * 0.05, 0.35),
                    ease: AGENCY_EASE,
                  }}
                  style={{ transformPerspective: 1050 }}
                  className="flex"
                >
                  <TiltCard
                    maxTilt={4.5}
                    glowColor="rgba(23, 107, 255, 0.12)"
                    className="flex w-full rounded-2xl"
                  >
                    <article
                      style={{ transformStyle: 'preserve-3d' }}
                      className="group flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4EAF5] bg-white transition-all duration-200 hover:border-[#176BFF]/45 hover:shadow-xl hover:shadow-[#071638]/8"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={(event) =>
                            openPreview(project, event.currentTarget)
                          }
                          aria-label={`Preview ${project.title}`}
                          className="relative block aspect-[4/3] w-full overflow-hidden bg-[#0B1020] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#22D3EE]"
                        >
                          <DepthImageReveal
                            delay={Math.min(index * 0.04, 0.25)}
                            className="h-full w-full"
                          >
                            <ImageWithFallback
                              src={project.imageUrl}
                              alt={project.imageAlt}
                              fallbackTitle={project.title}
                              lazy
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            />
                          </DepthImageReveal>

                          {/* Subtle Hover Scrim Overlay */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#0B1020]/82 via-[#0B1020]/20 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                          >
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                              <Eye className="h-3.5 w-3.5 text-[#22D3EE]" />
                              <span>Open Concept Preview</span>
                            </span>
                          </div>
                        </button>

                        <div
                          style={
                            prefersReduced
                              ? undefined
                              : { transform: 'translateZ(12px)' }
                          }
                          className="p-6"
                        >
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#64708A]">
                            <span className="tabular-nums font-semibold text-[#071638]">
                              {project.number}
                            </span>
                            <span aria-hidden="true">·</span>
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
                            : { transform: 'translateZ(14px)' }
                        }
                        className="border-t border-[#E4EAF5] px-6 py-4"
                      >
                        <button
                          type="button"
                          onClick={(event) =>
                            openPreview(project, event.currentTarget)
                          }
                          className="inline-flex min-h-[38px] items-center gap-2 text-sm font-semibold text-[#071638] transition-colors hover:text-[#176BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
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
        )}
      </div>

      {/* Accessible Project Concept Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1020]/78 p-3 backdrop-blur-xs sm:p-5"
            onClick={closePreview}
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.93, rotateX: 10, y: 18 }
              }
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95, rotateX: -6, y: 10 }
              }
              transition={{ duration: 0.28, ease: AGENCY_EASE }}
              style={{ transformPerspective: 1200 }}
              className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E4EAF5] bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E4EAF5] bg-white/95 px-5 py-3.5 backdrop-blur-xs sm:px-6">
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#64708A]">
                  <span className="tabular-nums font-semibold text-[#071638]">
                    {activeProject.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#176BFF]">
                    {activeProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.conceptLabel}</span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {filteredItems.length > 1 && (
                    <div className="mr-1 flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Previous concept"
                        onClick={() => stepPreview(-1)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4EAF5] text-[#101B3C] transition-colors hover:bg-[#F7F9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="hidden px-1 text-xs font-medium text-[#64708A] tabular-nums sm:inline">
                        {activeIndex + 1} / {filteredItems.length}
                      </span>
                      <button
                        type="button"
                        aria-label="Next concept"
                        onClick={() => stepPreview(1)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4EAF5] text-[#101B3C] transition-colors hover:bg-[#F7F9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <button
                    ref={closeButtonRef}
                    type="button"
                    aria-label="Close concept preview"
                    onClick={closePreview}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4EAF5] text-[#101B3C] transition-colors hover:bg-[#F7F9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Uncropped Full 4:3 Concept Artwork Frame */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B1020]">
                <ImageWithFallback
                  src={activeProject.imageUrl}
                  alt={activeProject.imageAlt}
                  fallbackTitle={activeProject.title}
                  lazy={false}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="portfolio-modal-title"
                  className="font-display text-xl font-bold tracking-tight text-[#071638] sm:text-2xl"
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

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EAF5] pt-5">
                  <p className="text-xs text-[#64708A]">
                    Concept work prepared by DIGITRIX AI to demonstrate visual
                    and engineering capability.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={closePreview}
                      className="min-h-[42px] rounded-lg border border-[#E4EAF5] px-4 py-2 text-sm font-semibold text-[#101B3C] transition-colors hover:bg-[#F7F9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                    >
                      Close
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello DIGITRIX AI, I saw your "${activeProject.title}" demonstration concept (${activeProject.category}) and would like to discuss a similar project.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brand-gradient inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                    >
                      <span>Request Similar Project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
