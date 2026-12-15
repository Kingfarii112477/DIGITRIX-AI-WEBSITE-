import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Eye, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
  buildWhatsAppUrl,
} from '../data/agencyData';
import { ImageWithFallback } from './ImageWithFallback';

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
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(
    null
  );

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
    <section id="portfolio" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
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
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-8 flex flex-wrap gap-2 rounded-xl border border-[#E4EAF5] bg-[#F7F9FF] p-1.5"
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
                className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF] sm:text-sm ${
                  isSelected
                    ? 'bg-white text-[#071638] shadow-xs ring-1 ring-[#E4EAF5]'
                    : 'text-[#64708A] hover:text-[#071638]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4EAF5] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#176BFF]/35"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Preview ${project.title}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F7F9FF] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#176BFF]"
                >
                  {project.visualType === 'brand-specimen' ? (
                    <BrandSpecimenVisual />
                  ) : (
                    <ImageWithFallback
                      src={project.imageUrl}
                      alt={`${project.title} — ${project.category} demonstration preview`}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                </button>

                <div className="p-6">
                  {/* Unboxed Metadata (Zero-Pill Rule) */}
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

              <div className="border-t border-[#E4EAF5] px-6 py-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex min-h-[36px] items-center gap-2 text-sm font-semibold text-[#071638] transition-colors hover:text-[#176BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
                >
                  <Eye className="h-4 w-4 text-[#176BFF]" aria-hidden="true" />
                  <span>Preview Concept</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Preview Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071638]/65 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E4EAF5] bg-white shadow-xl"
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
          </div>
        </div>
      )}
    </section>
  );
}
