import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileCode2,
  Github,
  Grid2x2,
  Info,
  Layers,
  ScanSearch,
  Database,
} from 'lucide-react';
import { ResearchProject } from '../data/portfolioData';
import { THEME_CLASSES } from '../theme/cardTheme';
import { BrutalistProjectIllustration } from './BrutalistIllustrations';

interface MoonKnightCaseStudyProps {
  project: ResearchProject;
  prevProject: ResearchProject;
  nextProject: ResearchProject;
  onBack: () => void;
  onSelectProject: (project: ResearchProject) => void;
}

const VERIFIED_SPECS = [
  { value: '256 × 256', label: 'Patch Size (px)' },
  { value: '128 px', label: 'Sliding Stride' },
  { value: '50%', label: 'Spatial Overlap' },
  { value: 'PDS XML → HDF5', label: 'Input / Output' },
] as const;

const PIPELINE_STEPS = [
  {
    num: '01',
    title: 'PDS Input',
    desc: 'Raw NASA lunar orbital image strips paired with PDS3/PDS4 XML headers.',
    icon: Layers,
  },
  {
    num: '02',
    title: 'Overlapping Tiling',
    desc: 'Extracts 256×256 patches with a 128-px stride (50% overlap) to keep edge features intact.',
    icon: Grid2x2,
  },
  {
    num: '03',
    title: 'Shadow Masks',
    desc: 'Applies Otsu thresholding plus morphological opening/closing to isolate shadows and clean noise.',
    icon: ScanSearch,
  },
  {
    num: '04',
    title: 'Metadata Sync',
    desc: 'Parses PDS XML and calculates per-tile pixel offsets, bounds, and shadow stats.',
    icon: FileCode2,
  },
  {
    num: '05',
    title: 'HDF5 Output',
    desc: 'Packages paired tiles, shadow masks, and metadata for downstream ML workflows.',
    icon: Database,
  },
] as const;

const SPEC_SHEETS = [
  {
    id: 'pipeline',
    label: '01 — Overlapping Tiling & Stride',
    subtitle: '256×256 Patches · 128-px Stride · 50% Overlap',
    metric: '256×256 · 50% Overlap',
    points: [
      'Slices large lunar orbital strips into uniform 256×256 image patches for model-ready batching.',
      'Uses a 128-pixel stride (50% overlap) so crater rims and shadow boundaries falling on one patch edge appear inside the neighboring tile.',
      'Computes per-tile pixel offsets and spatial bounding information relative to the parent strip.',
    ],
  },
  {
    id: 'shadow-masking',
    label: '02 — Otsu Shadow Ground Truth',
    subtitle: 'Automatic Binarisation & Noise Filtering',
    metric: 'Otsu + Morphology',
    points: [
      'Applies Otsu thresholding to separate bright sunlit terrain from deep lunar shadows automatically.',
      'Runs morphological opening and closing to reduce isolated speckle noise while retaining shadow shapes.',
      'Exports binary shadow masks intended as automated supervision for downstream computer-vision workflows (not validated against manual annotations).',
    ],
  },
  {
    id: 'metadata-hdf5',
    label: '03 — XML Provenance & HDF5',
    subtitle: 'PDS3/PDS4 Parsing & Structured Export',
    metric: 'PDS3/PDS4 → HDF5',
    points: [
      'Parses PDS3/PDS4 XML metadata headers and propagates relevant fields down to every generated tile.',
      'Tracks local spatial offsets, bounding coordinates, and shadow-related statistics per patch.',
      'Organizes processed imagery, binary masks, and provenance metadata into structured HDF5 output linked to the original scientific product.',
    ],
  },
] as const;

const ENGINEERING_DECISIONS = [
  {
    verb: 'Designed',
    title: 'Why 50% overlapping tiles instead of a fixed grid?',
    body: 'A non-overlapping grid cuts crater rims and shadow edges in half at patch borders. Overlapping by 128 pixels increases tile count, but keeps boundary features intact for downstream detection or segmentation.',
  },
  {
    verb: 'Automated',
    title: 'Why Otsu thresholding with morphological cleanup?',
    body: 'Hand-labeling thousands of lunar patches is impractical. Lunar imagery has stark sunlit-versus-shadow contrast, so Otsu selects a threshold automatically, and opening/closing removes small sensor speckle.',
  },
  {
    verb: 'Preserved',
    title: 'Why propagate XML metadata to every tile?',
    body: 'Slicing an orbital image without updating its coordinates breaks scientific traceability. Propagating offsets and bounds keeps every patch connected to its source PDS product.',
  },
] as const;

export function MoonKnightCaseStudy({
  project,
  prevProject,
  nextProject,
  onBack,
  onSelectProject,
}: MoonKnightCaseStudyProps) {
  const [activeSheetId, setActiveSheetId] = useState<string>(SPEC_SHEETS[0].id);
  const activeSheet =
    SPEC_SHEETS.find((s) => s.id === activeSheetId) || SPEC_SHEETS[0];

  return (
    <article className="min-h-[calc(100vh-72px)] bg-[#09090B] text-[#FAFAFA] pb-20">
      {/* Sticky Sub-Header Back Bar */}
      <div className="sticky top-16 lg:top-[72px] z-30 bg-[#09090B]/95 backdrop-blur-md border-b border-white/[0.08]">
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

      {/* Main Concise Content */}
      <div className={`${THEME_CLASSES.container} pt-9 sm:pt-12 space-y-10 sm:space-y-12`}>
        {/* Hero Header */}
        <header className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="max-w-3xl space-y-3 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-mono">
                <span className="text-amber-300">
                  02. Computer Vision · Planetary Remote Sensing
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-zinc-300 tabular-nums">Dec 2025 – Mar 2026</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] text-white leading-[1.1] [text-wrap:balance]">
                {project.title}
              </h1>

              <p className="text-sm sm:text-[15px] font-medium text-zinc-400">
                VGNET Lab, IISER Thiruvananthapuram · ISRO-Funded Project · Scientific Data Engineering
              </p>

              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.68] text-zinc-300 pt-1">
                Raw NASA lunar orbital images are massive strips wrapped in complex XML headers—too
                large to feed straight into computer-vision models. I engineered a modular preprocessing
                pipeline that slices them into overlapping tiles, builds automated shadow masks, preserves
                each tile’s spatial metadata, and exports structured data ready for downstream ML.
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

          {/* Verified Spec Strip (only real specs, zero fabricated metrics) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {VERIFIED_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl bg-[#111114] border border-white/[0.09] px-4 py-3.5"
              >
                <span className="font-mono text-[15px] sm:text-base font-semibold text-white block tabular-nums">
                  {spec.value}
                </span>
                <span className="text-[11px] text-zinc-400 block mt-0.5">
                  {spec.label}
                </span>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap items-center gap-2">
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

        {/* Visual 5-Step Pipeline Workflow */}
        <section className="space-y-4 border-t border-white/[0.07] pt-9">
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              How the Pipeline Works
            </h2>
            <p className="text-sm text-zinc-400">
              End-to-end flow from raw planetary orbital product to structured ML-ready dataset.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PIPELINE_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-xl bg-[#111114] border border-white/[0.09] p-4 flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-amber-300 font-semibold">
                      {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[15px] font-semibold text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Existing Schematic — Clearly Marked as Illustrative */}
        <section className="rounded-xl overflow-hidden border border-white/[0.1] bg-[#161410] p-4 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-zinc-300">Illustrative Pipeline Schematic</span>
            <span className="text-amber-300/90">Not an actual NASA / ISRO dataset sample</span>
          </div>
          <div className="rounded-lg overflow-hidden bg-[#F3EFE6] ring-1 ring-white/10">
            <BrutalistProjectIllustration projectId={project.id} />
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed flex items-start gap-2 pt-0.5">
            <Info className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              The diagram above is a schematic representation of the workflow, not a real orbital strip or validated pipeline output. See the linked GitHub repository for implementation code.
            </span>
          </p>
        </section>

        {/* Interactive Technical Specification Sheets */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              Technical Specification Sheets
            </h2>
            <span className="text-xs font-mono text-zinc-500">Select topic</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {SPEC_SHEETS.map((sheet) => {
              const active = sheet.id === activeSheetId;
              return (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => setActiveSheetId(sheet.id)}
                  className={`p-4 rounded-xl text-left flex flex-col justify-between gap-2 cursor-pointer transition-all border ${
                    active
                      ? 'bg-[#161a26] text-white border-blue-400/55 shadow-[0_8px_22px_-12px_rgba(37,99,235,0.65)]'
                      : 'bg-[#111114] text-zinc-300 border-white/[0.09] hover:border-white/25 hover:bg-[#16161B]'
                  }`}
                >
                  <div>
                    <span className="font-display text-sm sm:text-[15px] font-semibold block leading-tight">
                      {sheet.label}
                    </span>
                    <span
                      className={`text-xs font-mono block truncate mt-1 ${
                        active ? 'text-blue-200/90' : 'text-zinc-500'
                      }`}
                    >
                      {sheet.subtitle}
                    </span>
                  </div>
                  <div
                    className={`pt-2 border-t text-[11px] font-mono font-medium tabular-nums ${
                      active ? 'border-white/15 text-blue-200' : 'border-white/[0.07] text-zinc-400'
                    }`}
                  >
                    {sheet.metric}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#111114] border border-white/[0.09] p-5 sm:p-6 space-y-3">
            <h3 className="font-display text-base sm:text-lg font-semibold text-white">
              {activeSheet.label}
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-zinc-300">
              {activeSheet.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Key Engineering Decisions */}
        <section className="space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
            Why It Was Built This Way
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {ENGINEERING_DECISIONS.map((d) => (
              <div
                key={d.title}
                className="rounded-xl bg-[#111114] border border-white/[0.09] p-5 space-y-2"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-blue-300 block">
                  {d.verb}
                </span>
                <h3 className="font-display text-[15.5px] font-semibold text-white leading-snug">
                  {d.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Scope & Honesty Note */}
        <section className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-5 py-4 space-y-1.5 max-w-4xl">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 block">
            Scope &amp; Verification Note
          </span>
          <p className="text-xs sm:text-[13.5px] text-zinc-300 leading-relaxed">
            My contribution is the modular <strong className="text-white">preprocessing and scientific data-engineering pipeline</strong>—transforming raw PDS products into tiled, mask-paired datasets ready for downstream computer-vision research. No crater-detection or landing-site model was trained or evaluated inside this project, and no quantitative accuracy, IoU, Dice, throughput, or manual-label validation metrics are claimed.
          </p>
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

        {/* Bottom CTAs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="btn-outline-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold min-h-[44px] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to All Projects</span>
          </button>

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
    </article>
  );
}
