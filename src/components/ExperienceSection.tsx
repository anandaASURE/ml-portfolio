import { GraduationCap } from 'lucide-react';
import { EXPERIENCE_ITEMS, PROFILE } from '../data/portfolioData';
import { THEME_CLASSES } from '../theme/cardTheme';
import { Reveal } from './Reveal';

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

                      {/* Role + Right-Aligned Date */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6">
                        <span className="font-mono text-xs text-zinc-500 tabular-nums sm:hidden">
                          {exp.period}
                        </span>
                        <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-tight text-white">
                          {exp.role}
                        </h3>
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
                      <p className="mt-2 text-xs font-mono text-zinc-400">
                        {exp.projectTitle}
                        {exp.fundingNotice ? ` · ${exp.fundingNotice}` : ''}
                      </p>

                      {/* Summary Prose */}
                      <p className="mt-3.5 text-[14.5px] sm:text-[15px] leading-[1.7] text-zinc-400 max-w-[68ch]">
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

                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums sm:hidden">
                      {PROFILE.period}
                    </span>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-zinc-400 shrink-0" aria-hidden="true" />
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

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-500 max-w-[68ch]">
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
