import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { RESEARCH_PROJECTS, ResearchProject } from '../data/portfolioData';
import { getCategoryAccentText, getProjectPreviewBg } from '../theme/cardTheme';
import { BrutalistProjectIllustration } from './BrutalistIllustrations';

interface QuickProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: ResearchProject) => void;
  onJumpToSection: (sectionId: string) => void;
}

export function QuickProjectsModal({
  isOpen,
  onClose,
  onSelectProject,
  onJumpToSection,
}: QuickProjectsModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-projects-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1200px] max-h-[92vh] sm:max-h-[90vh] overflow-y-auto bg-[#111114] border-t sm:border border-white/10 rounded-t-2xl sm:rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-[#111114]/95 backdrop-blur-md px-5 sm:px-8 py-4 sm:py-5 flex items-start justify-between gap-4 border-b border-white/[0.08]">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
              <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Quick Overview · {RESEARCH_PROJECTS.length} Projects</span>
            </div>
            <h2
              id="quick-projects-modal-title"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
            >
              Research &amp; Engineering at a Glance
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Select any card to jump directly to that project and inspect its full technical specification.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick project overview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:bg-white hover:text-[#09090B] hover:border-white shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Cards Grid */}
        <div className="p-5 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {RESEARCH_PROJECTS.map((project) => {
              const previewBg = getProjectPreviewBg(project.category);
              const accentText = getCategoryAccentText(project.category);

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group text-left rounded-2xl bg-[#16161B] border border-white/[0.08] hover:border-white/25 overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <div className="w-full">
                    <div className={`${previewBg} p-3.5 border-b border-white/[0.06]`}>
                      <div className="rounded-lg overflow-hidden bg-[#F3EFE6] ring-1 ring-white/10">
                        <BrutalistProjectIllustration
                          projectId={project.id}
                          className="w-full h-auto block transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                        <span className={`${accentText} truncate`}>
                          {project.index}. {project.categoryLabel}
                        </span>
                        <span className="text-zinc-500 shrink-0 tabular-nums">
                          {project.timeframe}
                        </span>
                      </div>

                      <h3 className="font-display text-base sm:text-[17px] font-semibold tracking-tight text-white leading-snug group-hover:text-zinc-100">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed line-clamp-3">
                        {project.coreContribution}
                      </p>

                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 3).map((item) => (
                          <span
                            key={item}
                            className="inline-block rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10.5px] font-mono text-zinc-400"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="w-full px-4 sm:px-5 py-3 border-t border-white/[0.06] bg-white/[0.02] group-hover:bg-white/[0.06] transition-colors flex items-center justify-between gap-2 text-xs font-medium text-zinc-300 group-hover:text-white">
                    <span>Inspect Technical Spec</span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quick Jump Shortcuts */}
          <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs sm:text-sm text-zinc-500">
              Jump straight to research experience or technical skills:
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onJumpToSection('experience')}
                className="btn-outline-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium min-h-[40px] cursor-pointer"
              >
                <span>Experience</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToSection('capabilities')}
                className="btn-primary-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold min-h-[40px] cursor-pointer"
              >
                <span>Technical Arsenal</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
