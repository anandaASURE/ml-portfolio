import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Download, Github, X } from 'lucide-react';
import {
  EXPERIENCE_ITEMS,
  MajorSkill,
  PROFILE,
  RESEARCH_PROJECTS,
  ResearchProject,
} from '../data/portfolioData';

interface SkillProjectsModalProps {
  skill: MajorSkill | null;
  onClose: () => void;
  onOpenProject: (project: ResearchProject) => void;
  onJumpToExperience: (expId: string) => void;
}

export function SkillProjectsModal({
  skill,
  onClose,
  onOpenProject,
  onJumpToExperience,
}: SkillProjectsModalProps) {
  useEffect(() => {
    if (!skill) return;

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
  }, [skill, onClose]);

  if (!skill) return null;

  const matchingProjects = RESEARCH_PROJECTS.filter((project) =>
    project.skillIds.includes(skill.id)
  );
  const matchingExperience = EXPERIENCE_ITEMS.filter((exp) =>
    exp.skillIds.includes(skill.id)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[880px] max-h-[90vh] overflow-y-auto bg-[#111114] border-t sm:border border-white/10 rounded-t-2xl sm:rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-[#111114]/95 backdrop-blur-md px-5 sm:px-8 py-4 sm:py-5 flex items-start justify-between gap-4 border-b border-white/[0.08]">
          <div>
            <span className="font-mono text-xs text-zinc-400 block">
              {skill.categoryLabel} · Verified Resume Skill
            </span>
            <h2
              id="skill-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
            >
              {skill.label}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill projects window"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:bg-white hover:text-[#09090B] hover:border-white shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          <div className="rounded-xl bg-[#16161B] border border-white/[0.07] p-5 space-y-4">
            <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
              {skill.summary}
            </p>

            {skill.skillsBreakdown && skill.skillsBreakdown.length > 0 && (
              <div className="pt-3 border-t border-white/[0.07]">
                <span className="font-mono text-xs text-zinc-500 block mb-2.5">
                  Applied Stack &amp; Concepts
                </span>
                <div className="flex flex-wrap gap-2">
                  {skill.skillsBreakdown.map((item) => (
                    <span
                      key={item}
                      className="inline-block rounded-md bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 text-xs font-medium text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {skill.resumeBasis && (
              <p className="text-xs text-zinc-400 bg-white/[0.025] border border-white/[0.06] rounded-lg px-3.5 py-2.5 leading-relaxed">
                <span className="font-semibold text-zinc-200">Research Basis: </span>
                {skill.resumeBasis}
              </p>
            )}
          </div>

          {/* Matching Projects */}
          {matchingProjects.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                Connected Projects ({matchingProjects.length})
              </h3>

              <div className="space-y-3">
                {matchingProjects.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true" className="text-zinc-600">·</span>
                        <span className="text-zinc-500 tabular-nums">{project.timeframe}</span>
                      </div>
                      <h4 className="font-display text-base font-semibold text-white">
                        {project.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-400">
                        {project.coreContribution}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline-pill inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium min-h-[38px] whitespace-nowrap"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="btn-primary-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold min-h-[38px] whitespace-nowrap cursor-pointer"
                      >
                        <span>Inspect Spec</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matching Research Experience */}
          {matchingExperience.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                Connected Experience ({matchingExperience.length})
              </h3>

              <div className="space-y-3">
                {matchingExperience.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-xs text-zinc-400 block tabular-nums">
                        {exp.organization} · {exp.period}
                      </span>
                      <h4 className="font-display text-base font-semibold text-white">
                        {exp.role} — {exp.projectTitle}
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-400">{exp.impactSummary}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onJumpToExperience(exp.id)}
                      className="btn-outline-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium min-h-[38px] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>View Timeline</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer Resume Link */}
          <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs sm:text-sm text-zinc-500">
              Directly aligned with source of truth resume.
            </span>
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium min-h-[40px]"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
