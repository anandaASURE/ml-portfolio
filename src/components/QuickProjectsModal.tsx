import { useEffect } from 'react';
import { ArrowRight, Layers, X } from 'lucide-react';
import { RESEARCH_PROJECTS, ResearchProject } from '../data/portfolioData';
import { CaseStudyCard } from './CaseStudyCard';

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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1200px] max-h-[92vh] sm:max-h-[90vh] overflow-y-auto bg-[#111114] border border-white/10 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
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

        {/* Cards Grid: Desktop & Mobile use the full project cards */}
        <div className="p-4 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {RESEARCH_PROJECTS.map((project) => (
              <CaseStudyCard
                key={project.id}
                project={project}
                onOpen={(selected) => onSelectProject(selected)}
              />
            ))}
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
