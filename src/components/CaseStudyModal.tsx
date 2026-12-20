import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { ResearchProject } from '../data/portfolioData';
import { getCategoryAccentText, getProjectPreviewBg } from '../theme/cardTheme';
import { BrutalistProjectIllustration } from './BrutalistIllustrations';

interface CaseStudyModalProps {
  project: ResearchProject | null;
  initialSheetId?: string;
  onClose: () => void;
}

export function CaseStudyModal({
  project,
  initialSheetId,
  onClose,
}: CaseStudyModalProps) {
  const [activeSheetId, setActiveSheetId] = useState<string>('');

  useEffect(() => {
    if (project) {
      setActiveSheetId(initialSheetId || project.sheets[0]?.id || '');
    }
  }, [project, initialSheetId]);

  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  if (!project) return null;

  const activeSheet =
    project.sheets.find((sheet) => sheet.id === activeSheetId) || project.sheets[0];
  const accentText = getCategoryAccentText(project.category);
  const previewBg = getProjectPreviewBg(project.category);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="research-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1040px] max-h-[92vh] sm:max-h-[90vh] overflow-y-auto bg-[#111114] border-t sm:border border-white/10 rounded-t-2xl sm:rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Top Header */}
        <div className="sticky top-0 z-20 bg-[#111114]/95 backdrop-blur-md px-5 sm:px-8 py-4 sm:py-5 flex items-start justify-between gap-4 border-b border-white/[0.08]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono">
              <span className={accentText}>
                {project.index}. {project.categoryLabel}
              </span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-400 tabular-nums">{project.timeframe}</span>
              <span aria-hidden="true" className="text-zinc-600 hidden sm:inline">·</span>
              <span className="text-zinc-500 hidden sm:inline">{project.statusLabel}</span>
            </div>
            <h2
              id="research-modal-title"
              className="mt-1.5 font-display text-lg sm:text-2xl font-bold tracking-tight text-white [text-wrap:balance]"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-xs text-zinc-500 font-medium">
              {project.institutionContext}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close research project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:bg-white hover:text-[#09090B] hover:border-white shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-8">
          {/* Framed Architectural Schematic Illustration */}
          <div className={`rounded-2xl overflow-hidden border border-white/[0.08] ${previewBg} p-4 sm:p-6`}>
            <div className="flex items-center justify-between gap-3 text-xs font-mono text-zinc-400 mb-3">
              <span>Architectural / Pipeline Schematic</span>
              <span className={accentText}>{project.categoryLabel}</span>
            </div>
            <div className="rounded-xl overflow-hidden bg-[#F3EFE6] shadow-lg ring-1 ring-white/10">
              <BrutalistProjectIllustration projectId={project.id} />
            </div>
          </div>

          {/* TODO Asset Notice */}
          {project.technicalDetail.todoAssetNotice && (
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3.5 space-y-1 text-xs sm:text-[13px]">
              <span className="font-mono font-semibold text-amber-300 block">
                Asset placeholder note
              </span>
              <p className="text-zinc-300 leading-relaxed">
                {project.technicalDetail.todoAssetNotice}
              </p>
            </div>
          )}

          {/* Interactive Technical Specification Sheets Tabs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-base font-semibold text-white">
                Technical Specification Sheets
              </h3>
              <span className="text-xs font-mono text-zinc-500">Select sheet</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {project.sheets.map((sheet) => {
                const active = sheet.id === activeSheetId;
                return (
                  <button
                    key={sheet.id}
                    type="button"
                    onClick={() => setActiveSheetId(sheet.id)}
                    className={`p-3.5 rounded-xl text-left flex flex-col justify-between gap-2 cursor-pointer transition-colors border ${
                      active
                        ? 'bg-white text-[#09090B] border-white'
                        : 'bg-white/[0.02] text-zinc-300 border-white/[0.08] hover:border-white/25 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div>
                      <span className="font-display text-sm font-semibold block leading-tight">
                        {sheet.label}
                      </span>
                      <span
                        className={`text-xs font-mono block truncate mt-0.5 ${
                          active ? 'text-zinc-600' : 'text-zinc-500'
                        }`}
                      >
                        {sheet.subtitle}
                      </span>
                    </div>
                    {sheet.metricValue && (
                      <div
                        className={`pt-2 border-t text-[11px] font-mono font-medium tabular-nums ${
                          active
                            ? 'border-zinc-300 text-[#09090B]'
                            : 'border-white/[0.07] text-zinc-400'
                        }`}
                      >
                        {sheet.metricValue}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {activeSheet && (
              <div className="rounded-xl bg-[#16161B] border border-white/[0.07] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.07]">
                  <h4 className="font-display text-base font-semibold text-white">
                    {activeSheet.label} — {activeSheet.subtitle}
                  </h4>
                  {activeSheet.metricLabel && (
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {activeSheet.metricLabel}: <span className="text-zinc-200">{activeSheet.metricValue}</span>
                    </span>
                  )}
                </div>
                <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
                  {activeSheet.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 w-1 h-1 rounded-full bg-zinc-400 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Technical Narrative */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-semibold text-white">
              Technical Formulation &amp; Methodology
            </h3>
            <div className="space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.72] text-zinc-300">
              {project.technicalDetail.narrative.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Key Engineering Decisions */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-semibold text-white">
              Key Engineering Decisions &amp; Trade-Offs
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
              {project.technicalDetail.keyDecisions.map((decision) => (
                <div
                  key={decision.title}
                  className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-4 sm:p-5 space-y-1.5"
                >
                  <span className="text-sm font-semibold text-white block">
                    {decision.title}
                  </span>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {decision.reasoning}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Evaluation Metrics Table */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-semibold text-white">
              Evaluation Metrics &amp; Protocols
            </h3>
            <div className="rounded-xl border border-white/[0.08] overflow-hidden bg-[#16161B]">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/[0.04] text-zinc-400 font-mono text-xs border-b border-white/[0.08]">
                  <tr>
                    <th className="p-3.5 font-medium">Metric / Protocol</th>
                    <th className="p-3.5 font-medium">Specification</th>
                    <th className="p-3.5 font-medium hidden sm:table-cell">Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {project.evaluationMetrics.map((m) => (
                    <tr key={m.name} className="hover:bg-white/[0.02]">
                      <td className="p-3.5 font-medium text-white">{m.name}</td>
                      <td className="p-3.5 font-mono text-xs text-zinc-300 tabular-nums">{m.specification}</td>
                      <td className="p-3.5 text-zinc-400 hidden sm:table-cell text-xs leading-relaxed">{m.rationale}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Verified Resume Bullets */}
          <div className="rounded-xl bg-white/[0.02] border border-white/[0.07] p-5 space-y-3">
            <span className="font-mono text-xs text-zinc-400 block">
              Resume Source of Truth
            </span>
            <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
              {project.resumeBullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 w-1 h-1 rounded-full bg-zinc-400 shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div className="sticky bottom-0 z-20 bg-[#111114]/95 backdrop-blur-md border-t border-white/[0.08] px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold min-h-[42px]"
              >
                <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Open GitHub</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn-outline-pill px-5 py-2.5 text-sm font-medium min-h-[42px] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
