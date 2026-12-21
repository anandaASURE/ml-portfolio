import { EXPERIENCE_ITEMS, PROFILE, publicAsset } from '../data/portfolioData';
import { THEME_CLASSES } from '../theme/cardTheme';
import { TimelineVectorMark } from './GeometricVectorIcons';
import { Reveal } from './Reveal';

const INSTITUTE_LOGOS = {
  'vgnet-iiser': {
    src: publicAsset('assets/aistudio/image_277155e3.png'),
    alt: 'IISER Thiruvananthapuram institute logo',
    imgClass: 'w-full h-full object-contain scale-[1.45]',
  },
  'iit-dhanbad': {
    src: publicAsset('assets/aistudio/image_789647e1.png'),
    alt: 'IIT (ISM) Dhanbad institute logo',
    imgClass: 'h-full w-auto object-contain',
  },
} as const;

const EXPERIENCE_SKILL_SNAPSHOTS: Record<'vgnet-iiser' | 'iit-dhanbad', string[]> = {
  'vgnet-iiser': [
    'CV',
    'Thresholding',
    'Metadata Prep',
    'Image Tiling',
    'Dataset Creation',
  ],
  'iit-dhanbad': [
    'GNN',
    'GCN',
    'HyperGNN',
    'HyperGCN',
    'AllSet',
    '+5 models',
    'Research Mgmt',
  ],
};

interface ExperienceSectionProps {
  highlightedExperienceId?: string | null;
}

export function ExperienceSection({ highlightedExperienceId = null }: ExperienceSectionProps) {
  // Show most recent research internship first in the vertical timeline
  const orderedExperience = [...EXPERIENCE_ITEMS].reverse();

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-[#09090B] border-b border-white/[0.06]"
    >
      <div className={THEME_CLASSES.container}>
        <div className="max-w-4xl">
          {/* Section Title */}
          <Reveal variant="editorial">
            <div className="mb-12 sm:mb-14 space-y-2.5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white">
                Experience
              </h2>
              <p className="text-[15px] sm:text-base text-zinc-400 leading-relaxed">
                Research internships under faculty mentorship across hypergraph neural networks and ISRO-funded lunar remote sensing.
              </p>
            </div>
          </Reveal>

          {/* Clean Single-Line Vertical Timeline (Reference Image 3) */}
          <div className="relative pl-8 sm:pl-10">
            {/* Continuous Hairline Vertical Track */}
            <div
              aria-hidden="true"
              className="absolute left-[6px] top-2 bottom-4 w-px bg-zinc-800"
            />

            <div className="space-y-12 sm:space-y-14">
              {orderedExperience.map((exp, idx) => {
                const isLatest = idx === 0;
                const isHighlighted = highlightedExperienceId === exp.id;
                const logo = INSTITUTE_LOGOS[exp.id];
                const skillSnapshots = EXPERIENCE_SKILL_SNAPSHOTS[exp.id];

                return (
                  <Reveal key={exp.id} delay={idx * 90} variant="editorial">
                    <article
                      id={`experience-${exp.id}`}
                      className={`relative transition-all duration-300 ${
                        isHighlighted
                          ? 'rounded-2xl bg-white/[0.03] ring-1 ring-white/40 -mx-4 px-4 py-4 sm:-mx-5 sm:px-5 sm:py-5'
                          : ''
                      }`}
                    >
                      {/* Circular Timeline Node */}
                      <span
                        aria-hidden="true"
                        className={`absolute w-3 h-3 rounded-full ring-4 ring-[#09090B] ${
                          isHighlighted
                            ? 'top-6 -left-[15.5px] sm:-left-[19.5px] bg-white'
                            : 'top-2 -left-[31.5px] sm:-left-[39.5px]'
                        } ${isLatest ? 'bg-white' : 'bg-zinc-600'}`}
                      />

                      {/* Institute Logo + Role Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        <div className="w-[96px] h-14 sm:w-[112px] sm:h-16 rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden shrink-0 border border-white/20 shadow-sm">
                          <img
                            src={logo.src}
                            alt={logo.alt}
                            className={logo.imgClass}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          {/* Role + Right-Aligned Date */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-6">
                            <span className="font-mono text-xs text-zinc-500 tabular-nums sm:hidden">
                              {exp.period}
                            </span>
                            <div className="flex items-center gap-2.5 min-w-0">
                              <TimelineVectorMark variant={exp.id} className="w-7 h-7 shrink-0" />
                              <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-tight text-white">
                                {exp.role}
                              </h3>
                            </div>
                            <span className="hidden sm:inline font-mono text-[13px] text-zinc-500 tabular-nums whitespace-nowrap shrink-0">
                              {exp.period}
                            </span>
                          </div>

                          {/* Organization & Mentor */}
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-medium text-zinc-200">
                            <span>{exp.organization}</span>
                            <span aria-hidden="true" className="text-zinc-600">·</span>
                            <span className="text-zinc-400 font-normal">Mentor: {exp.mentor}</span>
                          </div>

                          {/* Project Focus Label */}
                          <p className="mt-1.5 text-xs font-mono text-zinc-400">
                            {exp.projectTitle}
                            {exp.fundingNotice ? ` · ${exp.fundingNotice}` : ''}
                          </p>
                        </div>
                      </div>

                      {/* Summary Prose */}
                      <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.7] text-zinc-400 max-w-[68ch]">
                        {exp.impactSummary}
                      </p>

                      {/* Verified Resume Bullets */}
                      <ul className="mt-3.5 space-y-2 text-[13.5px] sm:text-sm leading-relaxed text-zinc-400 max-w-[68ch]">
                        {exp.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1 h-1 rounded-full bg-zinc-500 shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Compact Uniform Transparent Bordered Skill Chips */}
                      <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-1.5 max-w-[68ch]">
                        {skillSnapshots.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center px-2.5 py-1 rounded-md border border-white/15 bg-transparent text-[11px] font-mono font-medium text-zinc-200 leading-none transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                );
              })}

              {/* Education Timeline Entry */}
              <Reveal delay={180} variant="editorial">
                <article className="relative pt-2">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31.5px] sm:-left-[39.5px] top-3.5 w-3 h-3 rounded-full bg-zinc-700 ring-4 ring-[#09090B]"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="w-[96px] h-14 sm:w-[112px] sm:h-16 rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden shrink-0 border border-white/20 shadow-sm">
                      <img
                        src={INSTITUTE_LOGOS['vgnet-iiser'].src}
                        alt={INSTITUTE_LOGOS['vgnet-iiser'].alt}
                        className={INSTITUTE_LOGOS['vgnet-iiser'].imgClass}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-6">
                        <span className="font-mono text-xs text-zinc-500 tabular-nums sm:hidden">
                          {PROFILE.period}
                        </span>
                        <div className="flex items-center gap-2.5 min-w-0">
                          <TimelineVectorMark variant="education" className="w-7 h-7 shrink-0" />
                          <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-tight text-white">
                            Education
                          </h3>
                        </div>
                        <span className="hidden sm:inline font-mono text-[13px] text-zinc-500 tabular-nums whitespace-nowrap shrink-0">
                          {PROFILE.period}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-medium text-zinc-200">
                        <span>Indian Institute of Science Education and Research (IISER) Thiruvananthapuram</span>
                      </div>

                      <p className="mt-1.5 text-sm text-zinc-300">
                        {PROFILE.degree}
                        <span aria-hidden="true" className="text-zinc-600 mx-2">·</span>
                        <span className="font-mono text-white font-semibold tabular-nums">
                          CGPA {PROFILE.cgpa}
                        </span>{' '}
                        <span className="text-zinc-500 text-xs">({PROFILE.cgpaContext})</span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-zinc-500 max-w-[68ch]">
                    Core coursework across multivariable calculus, linear algebra, probability &amp; statistics, graph theory, Fourier analysis, and optimization.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
