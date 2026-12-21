import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, FileText, Github } from 'lucide-react';
import { RESEARCH_PROJECTS, ResearchProject } from '../data/portfolioData';
import { getCategoryAccentText, THEME_CLASSES } from '../theme/cardTheme';
import { TrafficForecastingCaseStudy } from './TrafficForecastingCaseStudy';
import { MoonKnightCaseStudy } from './MoonKnightCaseStudy';

interface ProjectDetailPageProps {
  project: ResearchProject;
  initialSheetId?: string;
  onBack: () => void;
  onSelectProject: (project: ResearchProject) => void;
}

export function ProjectDetailPage({
  project,
  initialSheetId,
  onBack,
  onSelectProject,
}: ProjectDetailPageProps) {
  const [activeSheetId, setActiveSheetId] = useState<string>(
    initialSheetId || project.sheets[0]?.id || ''
  );

  useEffect(() => {
    setActiveSheetId(initialSheetId || project.sheets[0]?.id || '');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project, initialSheetId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  const activeSheet =
    project.sheets.find((sheet) => sheet.id === activeSheetId) || project.sheets[0];
  const accentText = getCategoryAccentText(project.category);

  const currentIndex = RESEARCH_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    RESEARCH_PROJECTS[(currentIndex - 1 + RESEARCH_PROJECTS.length) % RESEARCH_PROJECTS.length];
  const nextProject = RESEARCH_PROJECTS[(currentIndex + 1) % RESEARCH_PROJECTS.length];

  if (project.id === 'traffic-forecasting') {
    return (
      <TrafficForecastingCaseStudy
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
        onBack={onBack}
        onSelectProject={onSelectProject}
      />
    );
  }

  if (project.id === 'moonknight-cv') {
    return (
      <MoonKnightCaseStudy
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
        onBack={onBack}
        onSelectProject={onSelectProject}
      />
    );
  }

  return (
    <article className="min-h-[calc(100vh-72px)] bg-[#09090B] text-[#FAFAFA] pb-20">
      {/* Sub-Header Back Bar (sits cleanly beneath sticky Navbar) */}
      <div className="sticky top-16 lg:top-[72px] z-30 bg-[#09090B]/92 backdrop-blur-md border-b border-white/[0.08]">
        <div
          className={`${THEME_CLASSES.container} py-3.5 flex flex-wrap items-center justify-between gap-3`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="btn-outline-pill inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold min-h-[38px] cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to Projects</span>
            </button>
            <div className="hidden md:flex items-center gap-2 text-xs font-mono text-zinc-500 min-w-0">
              <span>Projects</span>
              <span aria-hidden="true">/</span>
              <span className="text-zinc-300 truncate">{project.title}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {project.paperOrReportUrl && (
              <a
                href={project.paperOrReportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold min-h-[38px] whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Survey Report</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}
            {project.certificateUrl && (
              <a
                href={project.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold min-h-[38px] whitespace-nowrap shrink-0"
              >
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Internship Certificate</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold min-h-[38px] whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Source Code</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Dedicated Project Content */}
      <div className={`${THEME_CLASSES.container} pt-10 sm:pt-14 space-y-10 sm:space-y-12`}>
        {/* Hero Header */}
        <header className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="max-w-4xl space-y-4 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-mono">
                <span className={accentText}>
                  {project.index}. {project.categoryLabel}
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-zinc-300 tabular-nums">{project.timeframe}</span>
                <span aria-hidden="true" className="text-zinc-600 hidden sm:inline">·</span>
                <span className="text-zinc-500">{project.statusLabel}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-white leading-[1.1] [text-wrap:balance]">
                {project.title}
              </h1>

              <p className="text-sm sm:text-[15px] font-medium text-zinc-400">
                {project.institutionContext}
              </p>
            </div>

            {project.thumbnailUrl && (
              <div className="w-40 sm:w-44 lg:w-48 aspect-video rounded-md overflow-hidden border border-white/[0.14] bg-[#0a0a0d] shadow-md shrink-0 sm:mt-1">
                <img
                  src={project.thumbnailUrl}
                  alt={project.thumbnailAlt || `${project.title} thumbnail`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          <p className="text-[15.5px] sm:text-[17px] leading-[1.72] text-zinc-300 max-w-[70ch]">
            {project.summary}
          </p>

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs font-medium px-3 py-1.5 rounded-md bg-[#111114] border border-white/[0.1] text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Interactive Technical Specification Sheets */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              Technical Specification Sheets
            </h2>
            <span className="text-xs font-mono text-zinc-500">Select sheet</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {project.sheets.map((sheet) => {
              const active = sheet.id === activeSheetId;
              return (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => setActiveSheetId(sheet.id)}
                  className={`p-4 rounded-xl text-left flex flex-col justify-between gap-2.5 cursor-pointer transition-all border ${
                    active
                      ? 'bg-gradient-to-b from-[#2563eb] to-[#1d4ed8] text-white border-blue-300/50 shadow-[0_8px_22px_-8px_rgba(37,99,235,0.65)]'
                      : 'bg-[#111114] text-zinc-300 border-white/[0.09] hover:border-white/25 hover:bg-[#16161B]'
                  }`}
                >
                  <div>
                    <span className="font-display text-sm sm:text-[15px] font-semibold block leading-tight">
                      {sheet.label}
                    </span>
                    <span
                      className={`text-xs font-mono block truncate mt-1 ${
                        active ? 'text-blue-100/90' : 'text-zinc-500'
                      }`}
                    >
                      {sheet.subtitle}
                    </span>
                  </div>
                  {sheet.metricValue && (
                    <div
                      className={`pt-2 border-t text-[11px] font-mono font-medium tabular-nums ${
                        active
                          ? 'border-white/20 text-white'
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
            <div className="rounded-xl bg-[#111114] border border-white/[0.09] p-5 sm:p-6 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
                <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                  {activeSheet.label} — {activeSheet.subtitle}
                </h3>
                {activeSheet.metricLabel && (
                  <span className="font-mono text-xs text-zinc-400 tabular-nums">
                    {activeSheet.metricLabel}:{' '}
                    <span className="text-zinc-200">{activeSheet.metricValue}</span>
                  </span>
                )}
              </div>
              <ul className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-zinc-300">
                {activeSheet.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Technical Formulation Narrative */}
        <section className="max-w-4xl space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
            Technical Formulation &amp; Methodology
          </h2>
          <div className="space-y-4 text-[15px] sm:text-base leading-[1.78] text-zinc-300">
            {project.technicalDetail.narrative.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Key Engineering Decisions */}
        <section className="space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
            Key Engineering Decisions &amp; Trade-Offs
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {project.technicalDetail.keyDecisions.map((decision) => (
              <div
                key={decision.title}
                className="rounded-xl bg-[#111114] border border-white/[0.09] p-5 space-y-2"
              >
                <span className="font-display text-[15.5px] font-semibold text-white block leading-snug">
                  {decision.title}
                </span>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {decision.reasoning}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Evaluation Metrics Table */}
        <section className="space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
            Evaluation Metrics &amp; Protocols
          </h2>
          <div className="rounded-xl border border-white/[0.09] overflow-hidden bg-[#111114]">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] text-zinc-400 font-mono text-xs border-b border-white/[0.08]">
                <tr>
                  <th className="p-4 font-medium">Metric / Protocol</th>
                  <th className="p-4 font-medium">Specification</th>
                  <th className="p-4 font-medium hidden sm:table-cell">Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {project.evaluationMetrics.map((m) => (
                  <tr key={m.name} className="hover:bg-white/[0.02]">
                    <td className="p-4 font-medium text-white">{m.name}</td>
                    <td className="p-4 font-mono text-xs text-zinc-300 tabular-nums">
                      {m.specification}
                    </td>
                    <td className="p-4 text-zinc-400 hidden sm:table-cell text-xs leading-relaxed">
                      {m.rationale}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Verified Resume Bullets */}
        <section className="rounded-xl bg-[#111114] border border-white/[0.09] p-5 sm:p-7 space-y-3.5 max-w-4xl">
          <span className="font-mono text-xs text-zinc-400 block uppercase tracking-wider">
            Resume Summary Points
          </span>
          <ul className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-zinc-300">
            {project.resumeBullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2.5 w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="group p-5 rounded-xl bg-[#111114] border border-white/[0.09] hover:border-white/25 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
          >
            <div className="min-w-0">
              <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1.5">
                <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                <span>Previous Project</span>
              </span>
              <span className="mt-1 font-display text-base font-semibold text-white block truncate group-hover:text-blue-200 transition-colors">
                {prevProject.title}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="group p-5 rounded-xl bg-[#111114] border border-white/[0.09] hover:border-white/25 text-right flex items-center justify-end gap-4 cursor-pointer transition-colors"
          >
            <div className="min-w-0">
              <span className="text-[11px] font-mono text-zinc-500 flex items-center justify-end gap-1.5">
                <span>Next Project</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
              <span className="mt-1 font-display text-base font-semibold text-white block truncate group-hover:text-blue-200 transition-colors">
                {nextProject.title}
              </span>
            </div>
          </button>
        </nav>

        {/* Bottom Back CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="btn-outline-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold min-h-[44px] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to All Projects</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.paperOrReportUrl && (
              <a
                href={project.paperOrReportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold min-h-[44px]"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Survey Report</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            )}
            {project.certificateUrl && (
              <a
                href={project.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold min-h-[44px]"
              >
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Internship Certificate</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold min-h-[44px]"
              >
                <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Open on GitHub</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
