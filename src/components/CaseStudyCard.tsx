import { ArrowUpRight, ChevronDown, ChevronUp, Github } from 'lucide-react';
import { ResearchProject } from '../data/portfolioData';
import { getCategoryAccentText, getProjectPreviewBg } from '../theme/cardTheme';
import { BrutalistProjectIllustration } from './BrutalistIllustrations';

interface CaseStudyCardProps {
  project: ResearchProject;
  featured?: boolean;
  isExpanded?: boolean;
  isHighlighted?: boolean;
  onToggleExpand?: (projectId: string) => void;
  onOpen: (project: ResearchProject, initialSheetId?: string) => void;
}

export function CaseStudyCard({
  project,
  featured = false,
  isExpanded = false,
  isHighlighted = false,
  onToggleExpand,
  onOpen,
}: CaseStudyCardProps) {
  const previewBg = getProjectPreviewBg(project.category);
  const accentText = getCategoryAccentText(project.category);

  return (
    <article
      id={`project-${project.id}`}
      className={`group/card obsidian-card obsidian-card-interactive h-full overflow-hidden flex ${
        featured ? 'flex-col lg:grid lg:grid-cols-12' : 'flex-col justify-between'
      } ${
        isHighlighted ? 'ring-2 ring-white/80 ring-offset-2 ring-offset-[#09090B]' : ''
      }`}
    >
      {/* Upper / Left Tinted Preview Chamber containing Preserved Project Illustration */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open technical deep-dive for ${project.title}`}
        className={`relative block w-full text-left cursor-pointer overflow-hidden ${previewBg} p-4 sm:p-6 flex items-center justify-center ${
          featured
            ? 'lg:col-span-6 lg:border-r border-b lg:border-b-0 border-white/[0.06]'
            : 'border-b border-white/[0.06]'
        }`}
      >
        <div className="w-full rounded-xl overflow-hidden bg-[#F3EFE6] shadow-[0_12px_36px_rgba(0,0,0,0.45)] ring-1 ring-white/10 transition-transform duration-300 ease-out group-hover/card:scale-[1.02]">
          <BrutalistProjectIllustration projectId={project.id} />
        </div>
      </button>

      {/* Card Body & Footer */}
      <div
        className={`p-5 sm:p-7 flex flex-col justify-between gap-5 ${
          featured ? 'lg:col-span-6' : 'flex-1'
        }`}
      >
        <div className="space-y-3.5">
          {/* Header Row: Title + Top-Right Arrow Link (Reference Image 4) */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono">
                <span className={accentText}>{project.categoryLabel}</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-zinc-500 tabular-nums">{project.timeframe}</span>
              </div>
              <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-tight text-white leading-snug [text-wrap:balance]">
                <button
                  type="button"
                  onClick={() => onOpen(project)}
                  className="text-left hover:text-zinc-200 transition-colors cursor-pointer"
                >
                  {project.title}
                </button>
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={`Inspect ${project.title}`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/25 hover:bg-white/[0.06] shrink-0 transition-colors cursor-pointer"
            >
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-150 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <p className="text-xs text-zinc-500 font-medium">
            {project.institutionContext}
          </p>

          {/* Summary */}
          <p className="text-[14.5px] leading-[1.68] text-zinc-400">
            {project.summary}
          </p>

          {/* Collapsible Verified Resume Bullets */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onToggleExpand?.(project.id)}
              aria-expanded={isExpanded}
              aria-controls={`details-${project.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer py-1"
            >
              <span>{isExpanded ? 'Hide key points' : 'Key engineering details'}</span>
              {isExpanded ? (
                <ChevronUp className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
              )}
            </button>

            {isExpanded && (
              <div
                id={`details-${project.id}`}
                className="mt-2.5 pt-3 border-t border-white/[0.06] space-y-2"
              >
                <ul className="space-y-2 text-[13px] leading-relaxed text-zinc-400">
                  {project.resumeBullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1 h-1 rounded-full bg-zinc-500 shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Metadata Tags + Quiet Actions */}
        <div className="space-y-4 pt-2 border-t border-white/[0.06]">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.techStack.slice(0, featured ? 7 : 5).map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-zinc-400"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="btn-primary-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold min-h-[38px] cursor-pointer"
            >
              <span>Inspect Spec</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium min-h-[38px]"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
