import { ProjectCategory, RESEARCH_PROJECTS, ResearchProject } from '../data/portfolioData';
import { THEME_CLASSES } from '../theme/cardTheme';
import { CaseStudyCard } from './CaseStudyCard';
import { Reveal } from './Reveal';

interface CaseStudiesSectionProps {
  filter: ProjectCategory;
  onFilterChange: (filter: ProjectCategory) => void;
  expandedTechIds: Record<string, boolean>;
  highlightedProjectIds?: string[];
  onToggleTechExpand: (studyId: string) => void;
  onSelectStudy: (study: ResearchProject, initialSheetId?: string) => void;
}

export function CaseStudiesSection({
  filter,
  onFilterChange,
  expandedTechIds,
  highlightedProjectIds = [],
  onToggleTechExpand,
  onSelectStudy,
}: CaseStudiesSectionProps) {
  const filteredProjects =
    filter === 'all'
      ? RESEARCH_PROJECTS
      : RESEARCH_PROJECTS.filter((p) => p.category === filter);

  const filterButtons: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'generative-ml', label: 'Generative AI' },
    { id: 'computer-vision', label: 'Computer Vision' },
    { id: 'graph-learning', label: 'Graph Learning' },
  ];

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 bg-[#09090B] border-b border-white/[0.06]"
    >
      <div className={THEME_CLASSES.container}>
        {/* Section Header + Right-Aligned Interactive Filter Buttons (Reference Image 4) */}
        <Reveal variant="editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="space-y-2.5 max-w-xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
                Featured Projects
              </h2>
              <p className="text-[15px] sm:text-base text-zinc-400 leading-relaxed">
                Selected systems spanning conditional diffusion, lunar orbital preprocessing, and hypergraph neural network analysis.
              </p>
            </div>

            {/* Interactive Filter Controls */}
            <div
              role="group"
              aria-label="Filter projects by domain"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0"
            >
              {filterButtons.map((btn) => {
                const active = filter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => onFilterChange(btn.id)}
                    className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] border-[1.5px] ${
                      active
                        ? 'bg-gradient-to-b from-[#2563eb] to-[#1d4ed8] text-white border-blue-300/50 font-semibold shadow-[0_6px_16px_-6px_rgba(37,99,235,0.65)]'
                        : 'bg-[#0b0b0e] text-zinc-300 border-white/15 hover:text-white hover:border-white/35'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Compact 3-Column Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 80}
              variant="scale"
              className="h-full"
            >
              <CaseStudyCard
                project={project}
                isExpanded={Boolean(expandedTechIds[project.id])}
                isHighlighted={highlightedProjectIds.includes(project.id)}
                onToggleExpand={onToggleTechExpand}
                onOpen={onSelectStudy}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
