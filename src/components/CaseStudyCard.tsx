import { useState } from 'react';
import { ArrowRight, Github } from 'lucide-react';
import { ResearchProject } from '../data/portfolioData';
import { SkillVectorIcon } from './GeometricVectorIcons';

interface CaseStudyCardProps {
  project: ResearchProject;
  featured?: boolean;
  isExpanded?: boolean;
  isHighlighted?: boolean;
  onToggleExpand?: (projectId: string) => void;
  onOpen: (project: ResearchProject, initialSheetId?: string) => void;
}

const PROJECT_CARD_META: Record<
  ResearchProject['category'],
  {
    shortTitle: string;
    shortStack: string;
    iconVariant: 'ml-genai' | 'cv' | 'graph-math';
    chamberStyle: string;
    dotActive: string;
  }
> = {
  'generative-ml': {
    shortTitle: 'Traffic4Cast',
    shortStack: 'TensorFlow · DDIM',
    iconVariant: 'ml-genai',
    chamberStyle:
      'bg-[#131722] [background-image:radial-gradient(circle_at_18%_82%,rgba(59,130,246,0.22),transparent_52%),radial-gradient(circle_at_84%_20%,rgba(14,165,233,0.16),transparent_48%)]',
    dotActive: 'bg-blue-400',
  },
  'computer-vision': {
    shortTitle: 'MoonKnightCV',
    shortStack: 'OpenCV · GDAL · HDF5',
    iconVariant: 'cv',
    chamberStyle:
      'bg-[#191412] [background-image:radial-gradient(circle_at_76%_18%,rgba(249,115,22,0.24),transparent_52%),radial-gradient(circle_at_20%_84%,rgba(244,63,94,0.16),transparent_50%)]',
    dotActive: 'bg-amber-400',
  },
  'graph-learning': {
    shortTitle: 'HyperGNN Survey',
    shortStack: 'PyTorch · Graph Theory',
    iconVariant: 'graph-math',
    chamberStyle:
      'bg-[#151320] [background-image:radial-gradient(circle_at_22%_78%,rgba(139,92,246,0.24),transparent_54%),radial-gradient(circle_at_82%_24%,rgba(236,72,153,0.15),transparent_48%)]',
    dotActive: 'bg-violet-400',
  },
};

export function CaseStudyCard({
  project,
  isHighlighted = false,
  onOpen,
}: CaseStudyCardProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const meta = PROJECT_CARD_META[project.category];

  // Build real mini-preview slides: slide 0 = project overview title, slides 1..N = spec sheets
  const slides = [
    {
      topMeta: `${project.timeframe} · ${project.categoryLabel.split(' & ')[0]}`,
      heading: project.title,
      detail: project.coreContribution,
      sheetId: undefined as string | undefined,
    },
    ...project.sheets.map((sheet) => ({
      topMeta: sheet.metricValue || project.timeframe,
      heading: sheet.label.replace(/^\d+\s*·\s*/, ''),
      detail: sheet.highlights[0] || sheet.subtitle,
      sheetId: sheet.id as string | undefined,
    })),
  ];

  const currentSlide = slides[slideIndex] || slides[0];

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <article
      id={`project-${project.id}`}
      className={`group/card h-full rounded-[12px] bg-[#111114] border border-white/[0.1] hover:border-white/25 p-1.5 flex flex-col justify-between shadow-[0_14px_34px_-22px_rgba(0,0,0,0.9)] transition-all duration-200 hover:-translate-y-0.5 ${
        isHighlighted ? 'ring-2 ring-blue-400 ring-offset-2 ring-offset-[#09090B]' : ''
      }`}
    >
      {/* Inner Softly Tinted Preview Chamber (Reference-Inspired Dark Mode) */}
      <div
        className={`relative rounded-[8px] ${meta.chamberStyle} border border-white/[0.06] p-4 sm:p-5 flex flex-col justify-between gap-4 min-h-[348px] overflow-hidden`}
      >
        {/* Top Row: Compact Meta + GitHub Icon */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11.5px] font-medium text-zinc-200/90 truncate">
            {currentSlide.topMeta}
          </span>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${meta.shortTitle} source code on GitHub`}
              title="Source Code on GitHub"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md text-zinc-300/80 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="font-mono text-[11px] text-zinc-400">{project.index}</span>
          )}
        </div>

        {/* Medium-Sized Framed Project Thumbnail inside existing ambient background */}
        {project.thumbnailUrl && (
          <button
            type="button"
            onClick={() => onOpen(project, currentSlide.sheetId)}
            aria-label={`Open details for ${project.title}`}
            className="block w-full aspect-video rounded-[6px] overflow-hidden border border-white/[0.12] bg-[#0a0a0d] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.85)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <img
              src={project.thumbnailUrl}
              alt={project.thumbnailAlt || `${meta.shortTitle} thumbnail`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-[1.02]"
            />
          </button>
        )}

        {/* Title / Small Preview Detail + Slide Next Arrow */}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <h3 className="font-display text-[17px] xl:text-[18px] font-semibold tracking-[-0.02em] text-white leading-[1.25] line-clamp-2">
              {currentSlide.heading}
            </h3>
            {slideIndex > 0 && (
              <p className="text-[12px] leading-relaxed text-zinc-300/90 line-clamp-2">
                {currentSlide.detail}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleNextSlide}
            aria-label={`Cycle quick preview detail (${slideIndex + 1} of ${slides.length})`}
            title="Next quick highlight"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-zinc-200 hover:text-white hover:bg-white/10 shrink-0 transition-transform duration-150 active:scale-95 cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Indicator Dots */}
        <div
          className="flex items-center justify-center gap-1.5 pt-0.5"
          role="tablist"
          aria-label={`Quick highlights for ${meta.shortTitle}`}
        >
          {slides.map((slide, idx) => {
            const active = idx === slideIndex;
            return (
              <button
                key={slide.heading}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View highlight ${idx + 1}: ${slide.heading}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  active ? `w-3.5 ${meta.dotActive}` : 'w-1.5 bg-white/25 hover:bg-white/45'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Compact Footer Row: Custom Icon + Short Identity + Prominent Highlighted View Button */}
      <div className="px-2.5 sm:px-3 pt-3.5 pb-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <SkillVectorIcon variant={meta.iconVariant} className="w-9 h-9 shrink-0" />
          <div className="min-w-0">
            <span className="font-display text-[13.5px] font-bold text-white block truncate leading-tight">
              {meta.shortTitle}
            </span>
            <span className="font-mono text-[10.5px] text-zinc-400 block truncate mt-0.5">
              {meta.shortStack}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpen(project, currentSlide.sheetId)}
          className="btn-primary-pill inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-[13px] font-bold whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer shadow-[0_8px_22px_-6px_rgba(37,99,235,0.85)]"
        >
          <span>View</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
