import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
} from 'lucide-react';
import {
  MajorSkill,
  OUTCOME_HIGHLIGHTS,
  PROFILE,
  publicAsset,
} from '../data/portfolioData';
import { THEME_CLASSES } from '../theme/cardTheme';
import { HighlightVectorBadge } from './GeometricVectorIcons';

interface HeroSectionProps {
  onExploreWork: () => void;
  onOpenQuickProjects: () => void;
  onSelectSkill: (skill: MajorSkill) => void;
  onSelectIiserTvm: () => void;
  onSelectIitDhanbad: () => void;
}

const INSTITUTE_LOGOS = {
  iiserTvm: publicAsset('assets/aistudio/image_277155e3.png'),
  iitDhanbad: publicAsset('assets/aistudio/image_789647e1.png'),
};

const AFFILIATION_SKILLS = {
  iiserTvm: {
    lead: 'CV',
    more: ['Thresholding', 'Metadata Prep', 'Image Tiling', 'Dataset Creation'],
    moreLabel: '+ 4 more skills',
  },
  iitDhanbad: {
    lead: 'GNN',
    more: ['GCN', 'HyperGNN', 'HyperGCN', 'AllSet', '+5 models', 'Research Mgmt'],
    moreLabel: '+ 6 more skills',
  },
} as const;

function HighlightIcon({ id }: { id: string }) {
  return <HighlightVectorBadge id={id} className="w-10 h-10 shrink-0" />;
}

export function HeroSection({
  onExploreWork,
  onOpenQuickProjects,
  onSelectIiserTvm,
  onSelectIitDhanbad,
}: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [expandedAffiliations, setExpandedAffiliations] = useState({
    iiser: false,
    iit: false,
  });

  const toggleAffiliationSkills = (key: 'iiser' | 'iit') => {
    setExpandedAffiliations((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      className={`${THEME_CLASSES.heroSectionBg} border-b border-white/[0.06]`}
    >
      <div className={`${THEME_CLASSES.container} pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-0 lg:pb-0`}>
        {/* Desktop viewport-fitted opening frame (mobile keeps natural flow) */}
        <div className="lg:min-h-[calc(100svh-74px)] lg:flex lg:items-center lg:py-4 xl:py-6">
          {/* Main Hero Split: Mobile shows trimmed text first then glassmorphic profile card; desktop unchanged */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-10 xl:gap-12 items-stretch lg:items-center">
          {/* Mobile-Only Glassmorphic Profile Card (sits BELOW starting text on mobile) */}
          <div className="order-2 lg:hidden mobile-glass-card p-4 space-y-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="relative w-[76px] h-[76px] sm:w-[88px] sm:h-[88px] rounded-2xl overflow-hidden border border-white/15 bg-zinc-900 shrink-0">
                {!imgError ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Portrait of Ananda Jana, Machine Learning and Research candidate"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-white font-display text-xl font-bold">
                    AJ
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-0.5">
                <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white truncate">
                  {PROFILE.name}
                </h2>
                <p className="text-[13px] font-medium text-zinc-300 truncate">
                  {PROFILE.headlineRole}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-zinc-500 pt-0.5">
                  <span className="text-zinc-300 tabular-nums">CGPA {PROFILE.cgpa}</span>
                  <span aria-hidden="true">·</span>
                  <span>IISER TVM</span>
                </div>
              </div>
            </div>

            {/* Compact Clickable Institute Tiles on Mobile (Frosted Glass) */}
            <div className="grid grid-cols-2 gap-2.5 items-start">
              <div className="mobile-glass-tile flex flex-col justify-between gap-2 p-2.5 transition-colors">
                <button
                  type="button"
                  onClick={onSelectIiserTvm}
                  className="flex flex-col items-center gap-2 min-w-0 w-full text-center cursor-pointer"
                >
                  <span className="w-16 h-16 aspect-square rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                    <img
                      src={INSTITUTE_LOGOS.iiserTvm}
                      alt="IISER Thiruvananthapuram"
                      className="w-full h-full object-contain scale-[1.7]"
                    />
                  </span>
                  <div className="min-w-0 w-full">
                    <span className="text-xs font-semibold text-white block truncate">IISER TVM</span>
                    <span className="text-[10.5px] font-mono text-zinc-300 block truncate">CV Pipeline</span>
                  </div>
                </button>

                <div className="pt-1.5 border-t border-white/[0.08]">
                  <button
                    type="button"
                    aria-expanded={expandedAffiliations.iiser}
                    aria-controls="mobile-iiser-skills"
                    onClick={() => toggleAffiliationSkills('iiser')}
                    className="w-full flex items-center justify-between gap-1 text-[9.5px] font-mono text-zinc-200 hover:text-white cursor-pointer transition-colors py-0.5"
                  >
                    <span className="truncate">
                      {AFFILIATION_SKILLS.iiserTvm.lead} {AFFILIATION_SKILLS.iiserTvm.moreLabel}
                    </span>
                    <ChevronDown
                      className={`w-3 h-3 shrink-0 text-zinc-400 transition-transform duration-200 ${
                        expandedAffiliations.iiser ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id="mobile-iiser-skills"
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      expandedAffiliations.iiser
                        ? 'grid-rows-[1fr] opacity-100 mt-1.5'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[9.5px] leading-[1.45] font-mono text-zinc-300">
                        {AFFILIATION_SKILLS.iiserTvm.more.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mobile-glass-tile flex flex-col justify-between gap-2 p-2.5 transition-colors">
                <button
                  type="button"
                  onClick={onSelectIitDhanbad}
                  className="flex flex-col items-center gap-2 min-w-0 w-full text-center cursor-pointer"
                >
                  <span className="w-16 h-16 aspect-square rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                    <img
                      src={INSTITUTE_LOGOS.iitDhanbad}
                      alt="IIT (ISM) Dhanbad"
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <div className="min-w-0 w-full">
                    <span className="text-xs font-semibold text-white block truncate">IIT Dhanbad</span>
                    <span className="text-[10px] font-mono text-zinc-300 block leading-tight">Deep Learning Internship</span>
                  </div>
                </button>

                <div className="pt-1.5 border-t border-white/[0.08]">
                  <button
                    type="button"
                    aria-expanded={expandedAffiliations.iit}
                    aria-controls="mobile-iit-skills"
                    onClick={() => toggleAffiliationSkills('iit')}
                    className="w-full flex items-center justify-between gap-1 text-[9.5px] font-mono text-zinc-200 hover:text-white cursor-pointer transition-colors py-0.5"
                  >
                    <span className="truncate">
                      {AFFILIATION_SKILLS.iitDhanbad.lead} {AFFILIATION_SKILLS.iitDhanbad.moreLabel}
                    </span>
                    <ChevronDown
                      className={`w-3 h-3 shrink-0 text-zinc-400 transition-transform duration-200 ${
                        expandedAffiliations.iit ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id="mobile-iit-skills"
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      expandedAffiliations.iit
                        ? 'grid-rows-[1fr] opacity-100 mt-1.5'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[9.5px] leading-[1.45] font-mono text-zinc-300">
                        {AFFILIATION_SKILLS.iitDhanbad.more.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenQuickProjects}
              className="btn-quick-green-pill w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left cursor-pointer min-h-[46px]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-6 h-6 rounded-full bg-zinc-200/90 text-[#09090B] flex items-center justify-center shrink-0">
                  <Layers className="w-3.5 h-3.5" strokeWidth={2.4} aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-white truncate">
                  Quick Projects Overview (3)
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-300 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Left Column: Trimmed Atmospheric Mobile Intro / Full Desktop Copy */}
          <div className="order-1 lg:order-none lg:col-span-7 flex flex-col justify-center gap-4 sm:gap-5 lg:gap-5 xl:gap-6">
            <div className="space-y-2.5 sm:space-y-3 lg:space-y-3.5 xl:space-y-4">
              {/* Quiet unboxed eyebrow line (trimmed on mobile, full on desktop) */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] sm:text-[13px] font-medium text-zinc-400">
                <span className="text-zinc-200">BS-MS Data Science</span>
                <span className="hidden lg:inline text-zinc-200">(Year 3)</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="lg:hidden">IISER TVM</span>
                <span className="hidden lg:inline">IISER Thiruvananthapuram</span>
                <span aria-hidden="true" className="text-zinc-600 hidden lg:inline">·</span>
                <span className="font-mono text-zinc-400 tabular-nums hidden lg:inline">
                  CGPA {PROFILE.cgpa}
                </span>
              </div>

              {/* Mobile-Only Compact Two-Tone Headline */}
              <h1 className="lg:hidden font-display font-bold tracking-[-0.035em] text-[clamp(2.2rem,9vw,3rem)] leading-[1.03] [text-wrap:balance]">
                <span className="text-white block">ML, Vision &amp;</span>
                <span className="text-zinc-500 block">Graph Learning.</span>
              </h1>

              {/* Desktop Full Two-Tone Headline (Unchanged) */}
              <h1 className="hidden lg:block font-display font-bold tracking-[-0.03em] lg:text-[clamp(2.35rem,3.6vw,3.65rem)] lg:leading-[1.05] [text-wrap:balance]">
                <span className="text-white block">Generative models, computer vision</span>
                <span className="text-zinc-500 block">&amp; graph learning, built to be reproducible.</span>
              </h1>

              {/* Mobile-Only Concise Subtitle */}
              <p className="lg:hidden text-[13.5px] leading-snug text-zinc-400 max-w-[36ch]">
                Reproducible research systems — lunar CV, diffusion &amp; HyperGNNs.
              </p>

              {/* Desktop Plain, Honest Researcher Summary (Unchanged) */}
              <p className="hidden lg:block lg:text-[15.5px] xl:text-[16.5px] lg:leading-[1.6] text-zinc-400 max-w-[60ch]">
                {PROFILE.summary}
              </p>

              {/* Desktop Plainly Stated Target Roles (Unchanged, skipped on mobile initial screen) */}
              <div className="hidden lg:block pt-0.5 space-y-1 max-w-[60ch]">
                <p className="text-[13.5px] text-zinc-300 leading-snug">
                  <span className="text-zinc-500 font-mono text-xs mr-2">Target roles</span>
                  {PROFILE.targetRoles.join(' · ')}
                </p>
                <p className="text-[12.5px] text-zinc-500">
                  Also open to Applied Scientist &amp; Scientific Computing roles (intern or full-time).
                </p>
              </div>
            </div>

            {/* Action Buttons: Compact side-by-side pills on mobile, unchanged expanding pills on desktop */}
            <div className="pt-1 lg:pt-0 space-y-2.5 lg:space-y-4">
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5 lg:gap-3.5">
                {/* Special Primary Pill: Solid #2605ff Expanding Pill + Fixed Circular Bold ArrowUpRight Icon */}
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="group relative inline-flex items-center gap-2 lg:gap-3.5 pl-1.5 pr-3 lg:pl-2 lg:pr-5 py-1.5 lg:py-2 min-h-[50px] lg:min-h-[54px] text-left cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c66ff]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#2605ff] border-[1.5px] border-white/25 shadow-[0_12px_28px_-10px_rgba(38,5,255,0.75)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-[1.06] group-hover:scale-y-[1.1] group-active:scale-[0.99]"
                  />
                  <span
                    aria-hidden="true"
                    className="relative z-10 w-9 h-9 lg:w-11 lg:h-11 rounded-full bg-[#160399] ring-2 ring-white/30 flex items-center justify-center shrink-0 overflow-hidden shadow-md"
                  >
                    <ArrowUpRight
                      className="w-4 h-4 lg:w-5 lg:h-5 text-white"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="relative z-10 flex flex-col leading-tight pr-0.5 lg:pr-1 min-w-0">
                    <span className="font-display text-[13px] lg:text-[15.5px] font-bold text-white tracking-tight whitespace-nowrap truncate">
                      View Projects
                    </span>
                    <span className="text-[9.5px] lg:text-[11px] font-mono text-blue-100/90 whitespace-nowrap mt-0.5">
                      3 Systems
                    </span>
                  </span>
                  <ArrowRight
                    className="hidden lg:block relative z-10 w-4 h-4 text-white/95 ml-auto shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                {/* Special Secondary Pill: White Expanding Pill + Fixed Circular Portrait */}
                <a
                  href={PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-2 lg:gap-3.5 pl-1.5 pr-3 lg:pl-2 lg:pr-5 py-1.5 lg:py-2 min-h-[50px] lg:min-h-[54px] text-left rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFFFFF] via-[#F8FAFC] to-[#E2E8F0] border-[1.5px] border-white shadow-[0_12px_28px_-12px_rgba(0,0,0,0.68)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-[1.06] group-hover:scale-y-[1.1] group-active:scale-[0.99]"
                  />
                  <span className="relative z-10 w-9 h-9 lg:w-11 lg:h-11 rounded-full bg-zinc-900 ring-2 ring-zinc-900/15 overflow-hidden shrink-0 shadow-md flex items-center justify-center">
                    {!imgError ? (
                      <img
                        src={PROFILE.portraitUrl}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <span className="font-display text-xs font-bold text-white">AJ</span>
                    )}
                  </span>
                  <span className="relative z-10 flex flex-col leading-tight pr-0.5 lg:pr-1 min-w-0">
                    <span className="font-display text-[13px] lg:text-[15.5px] font-bold text-[#09090B] tracking-tight whitespace-nowrap truncate">
                      Download CV
                    </span>
                    <span className="text-[9.5px] lg:text-[11px] font-mono text-zinc-600 whitespace-nowrap mt-0.5">
                      Resume · PDF
                    </span>
                  </span>
                  <Download
                    className="hidden lg:block relative z-10 w-4 h-4 text-zinc-800 ml-auto shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                {/* Minimal Icon Actions (frosted obsidian circle style on mobile, quiet on desktop) */}
                <div className="col-span-2 sm:col-span-1 flex items-center justify-start gap-2 pt-0.5 sm:pt-0 sm:pl-1">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub (@anandaASURE)"
                    className="inline-flex items-center justify-center w-9 h-9 lg:w-11 lg:h-11 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md lg:backdrop-blur-none lg:bg-transparent lg:border-transparent hover:border-white/25 hover:bg-white/[0.12] lg:hover:bg-white/[0.05] text-zinc-200 lg:text-zinc-400 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4 lg:w-5 lg:h-5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                    className="inline-flex items-center justify-center w-9 h-9 lg:w-11 lg:h-11 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md lg:backdrop-blur-none lg:bg-transparent lg:border-transparent hover:border-white/25 hover:bg-white/[0.12] lg:hover:bg-white/[0.05] text-zinc-200 lg:text-zinc-400 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4 lg:w-5 lg:h-5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title={copied ? 'Email copied!' : `Copy ${PROFILE.email}`}
                    className="inline-flex items-center justify-center w-9 h-9 lg:w-11 lg:h-11 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md lg:backdrop-blur-none lg:bg-transparent lg:border-transparent hover:border-white/25 hover:bg-white/[0.12] lg:hover:bg-white/[0.05] text-zinc-200 lg:text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 lg:w-5 lg:h-5 text-zinc-200 lg:text-blue-400" aria-hidden="true" />
                    ) : (
                      <Mail className="w-4 h-4 lg:w-5 lg:h-5" aria-hidden="true" />
                    )}
                  </button>
                  <span className="lg:hidden text-[11px] font-mono text-zinc-400 pl-1 truncate">
                    {copied ? 'Email copied' : PROFILE.email}
                  </span>
                  <span className="hidden xl:inline text-xs font-mono text-zinc-500 pl-1">
                    {copied ? 'Copied email' : PROFILE.email}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Right Column: Sleek Face Card (Extrapolated Smoked Glassmorphic Effect) */}
          <div className="hidden lg:flex lg:col-span-5">
            <div className="glass-profile-card w-full p-5 xl:p-5 flex flex-col justify-between gap-3.5">
              {/* Top Meta Strip */}
              <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-white/[0.07]">
                <span className="text-xs font-medium text-zinc-400">
                  Research Profile
                </span>
                <span className="font-mono text-xs font-medium text-zinc-200 tabular-nums">
                  CGPA {PROFILE.cgpa}
                </span>
              </div>

              {/* Circular Portrait & Identity */}
              <div className="flex flex-col items-center text-center py-0.5">
                <div className="relative p-1 rounded-full border border-white/15 bg-gradient-to-b from-white/10 to-transparent">
                  <div className="w-24 h-24 xl:w-28 xl:h-28 rounded-full overflow-hidden bg-zinc-900">
                    {!imgError ? (
                      <img
                        src={PROFILE.portraitUrl}
                        alt="Portrait of Ananda Jana, Machine Learning and Research candidate"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900 text-white">
                        <span className="font-display text-2xl font-bold">AJ</span>
                      </div>
                    )}
                  </div>
                </div>

                <h2 className="mt-2.5 font-display text-xl xl:text-[22px] font-bold tracking-tight text-white leading-tight">
                  {PROFILE.name}
                </h2>
                <p className="text-[13px] font-medium text-zinc-300 mt-0.5">
                  {PROFILE.headlineRole}
                </p>
                <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                  BS-MS I2 Data Science · {PROFILE.period}
                </p>
              </div>

              {/* Clickable Research Affiliations */}
              <div className="pt-3 border-t border-white/[0.07] space-y-2">
                <div className="flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Research Affiliations</span>
                  <span className="font-mono">Click to inspect</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 items-start">
                  <div className="glass-tile p-2.5 flex flex-col justify-between gap-2 transition-colors hover:border-white/25">
                    <button
                      type="button"
                      onClick={onSelectIiserTvm}
                      className="group space-y-1.5 text-left cursor-pointer w-full"
                    >
                      <div className="flex items-start justify-between gap-1 min-h-[26px]">
                        <span className="font-mono text-[10.5px] font-medium text-zinc-200 leading-tight">
                          CV Pipeline
                        </span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="w-16 h-16 xl:w-[72px] xl:h-[72px] aspect-square mx-auto rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden shadow-sm">
                        <img
                          src={INSTITUTE_LOGOS.iiserTvm}
                          alt="IISER Thiruvananthapuram institute logo"
                          className="w-full h-full object-contain scale-[1.7]"
                        />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-white block leading-tight">
                          IISER TVM
                        </span>
                        <span className="text-[11px] text-zinc-500 block truncate mt-0.5">
                          MoonKnightCV
                        </span>
                      </div>
                    </button>

                    <div className="pt-2 border-t border-white/[0.08]">
                      <button
                        type="button"
                        aria-expanded={expandedAffiliations.iiser}
                        aria-controls="desktop-iiser-skills"
                        onClick={() => toggleAffiliationSkills('iiser')}
                        className="w-full flex items-center justify-between gap-1.5 text-[10px] font-mono font-medium text-zinc-200 hover:text-white cursor-pointer transition-colors py-0.5"
                      >
                        <span className="truncate">
                          {AFFILIATION_SKILLS.iiserTvm.lead} {AFFILIATION_SKILLS.iiserTvm.moreLabel}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 shrink-0 text-zinc-400 transition-transform duration-200 ${
                            expandedAffiliations.iiser ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        id="desktop-iiser-skills"
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                          expandedAffiliations.iiser
                            ? 'grid-rows-[1fr] opacity-100 mt-1.5'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-[10px] leading-[1.45] font-mono text-zinc-300">
                            {AFFILIATION_SKILLS.iiserTvm.more.join(' · ')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glass-tile p-2.5 flex flex-col justify-between gap-2 transition-colors hover:border-white/25">
                    <button
                      type="button"
                      onClick={onSelectIitDhanbad}
                      className="group space-y-1.5 text-left cursor-pointer w-full"
                    >
                      <div className="flex items-start justify-between gap-1 min-h-[26px]">
                        <span className="font-mono text-[10.5px] font-medium text-zinc-200 leading-tight">
                          Deep Learning Internship
                        </span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="w-16 h-16 xl:w-[72px] xl:h-[72px] aspect-square mx-auto rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden shadow-sm">
                        <img
                          src={INSTITUTE_LOGOS.iitDhanbad}
                          alt="IIT (ISM) Dhanbad institute logo"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-white block leading-tight">
                          IIT (ISM) Dhanbad
                        </span>
                        <span className="text-[11px] text-zinc-500 block truncate mt-0.5">
                          HyperGNN Analysis
                        </span>
                      </div>
                    </button>

                    <div className="pt-2 border-t border-white/[0.08]">
                      <button
                        type="button"
                        aria-expanded={expandedAffiliations.iit}
                        aria-controls="desktop-iit-skills"
                        onClick={() => toggleAffiliationSkills('iit')}
                        className="w-full flex items-center justify-between gap-1.5 text-[10px] font-mono font-medium text-zinc-200 hover:text-white cursor-pointer transition-colors py-0.5"
                      >
                        <span className="truncate">
                          {AFFILIATION_SKILLS.iitDhanbad.lead} {AFFILIATION_SKILLS.iitDhanbad.moreLabel}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 shrink-0 text-zinc-400 transition-transform duration-200 ${
                            expandedAffiliations.iit ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        id="desktop-iit-skills"
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                          expandedAffiliations.iit
                            ? 'grid-rows-[1fr] opacity-100 mt-1.5'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-[10px] leading-[1.45] font-mono text-zinc-300">
                            {AFFILIATION_SKILLS.iitDhanbad.more.join(' · ')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Glassmorphic Black-to-Gray Quick Projects Overview Trigger */}
              <button
                type="button"
                onClick={onOpenQuickProjects}
                className="group btn-quick-green-pill w-full px-3.5 py-2.5 flex items-center justify-between gap-3 cursor-pointer min-h-[48px]"
              >
                <div className="flex items-center gap-3 min-w-0 text-left">
                  <span className="w-7 h-7 rounded-full bg-zinc-200/90 text-[#09090B] flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(255,255,255,0.18)]">
                    <Layers className="w-3.5 h-3.5" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-[13.5px] font-semibold text-white block leading-tight">
                      Quick Projects Overview (3)
                    </span>
                    <span className="text-[10.5px] text-zinc-300/85 block truncate mt-0.5">
                      Inspect specs without scrolling
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-zinc-300 group-hover:text-white shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
          </div>
        </div>

        {/* Full-Width Key Highlights Strip (Horizontal Snap-Scroll on Mobile, 4-Col Grid on Desktop) */}
        <div className="mt-10 sm:mt-14 lg:mt-0 pt-8 lg:py-10 border-t border-white/[0.06]">
          <div className="flex items-center justify-between mb-4 sm:hidden text-xs text-zinc-500">
            <span className="font-medium text-zinc-300">Research Highlights</span>
            <span className="font-mono">Swipe →</span>
          </div>

          <div className="flex overflow-x-auto no-scrollbar smooth-horizontal-scroll snap-x snap-mandatory gap-3.5 pb-2 -mx-5 px-5 scroll-px-5 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
            {OUTCOME_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="obsidian-card obsidian-card-interactive w-[82vw] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <HighlightIcon id={item.id} />
                    <span className="text-[11px] font-mono text-zinc-500 text-right leading-tight">
                      {item.context.split(' · ')[0]}
                    </span>
                  </div>
                  <h3 className="font-display text-[15.5px] font-semibold text-white leading-snug">
                    {item.outcomeTitle}
                  </h3>
                </div>
                <p className="text-[13px] text-zinc-400 leading-relaxed">
                  {item.workflowSummary}
                </p>
              </div>
            ))}
            {/* Trailing padding spacer for mobile snap strip */}
            <div aria-hidden="true" className="w-1 shrink-0 sm:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
