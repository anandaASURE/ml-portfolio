import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Database,
  FileCode2,
  Github,
  Grid2x2,
  Layers,
  ScanSearch,
} from 'lucide-react';
import { ResearchProject } from '../data/portfolioData';
import { THEME_CLASSES } from '../theme/cardTheme';
import { BentoWireframeArt } from './BentoWireframeArt';

interface MoonKnightCaseStudyProps {
  project: ResearchProject;
  prevProject: ResearchProject;
  nextProject: ResearchProject;
  onBack: () => void;
  onSelectProject: (project: ResearchProject) => void;
}

const PIPELINE_STEPS = [
  {
    num: '01',
    title: 'PDS Input',
    desc: 'Raw lunar orbital image strips paired with PDS3/PDS4 XML headers.',
    icon: Layers,
    art: 'corner-arc' as const,
  },
  {
    num: '02',
    title: 'Overlapping Tiling',
    desc: 'Extracts 256×256 patches with a 128-px stride (50% overlap) to preserve edge features.',
    icon: Grid2x2,
    art: 'grid-mesh' as const,
  },
  {
    num: '03',
    title: 'Shadow Masks',
    desc: 'Runs Otsu thresholding plus morphological opening/closing to isolate lunar shadows.',
    icon: ScanSearch,
    art: 'corner-arc' as const,
  },
  {
    num: '04',
    title: 'Metadata Sync',
    desc: 'Parses PDS XML and calculates per-tile pixel offsets, bounds, and shadow stats.',
    icon: FileCode2,
    art: 'grid-mesh' as const,
  },
  {
    num: '05',
    title: 'HDF5 Output',
    desc: 'Packages paired tiles, binary masks, and provenance metadata ready for ML.',
    icon: Database,
    art: 'corner-arc' as const,
  },
] as const;

const BUILD_STAGES = [
  {
    step: 'Stage 01 · Ingestion',
    title: 'Reading Raw Planetary Strips with GDAL',
    what: 'NASA Planetary Data System (PDS) lunar observations arrive as massive, high-bit-depth raster strips paired with XML descriptor files—far too large to load straight into a vision model.',
    how: [
      'Uses GDAL to read scientific raster arrays while preserving spatial references and original intensity precision.',
      'Pairs each raster strip with its accompanying PDS3/PDS4 XML label before any slicing begins.',
      'Keeps ingestion decoupled from segmentation and export so new orbital products can be added cleanly.',
    ],
    art: 'corner-arc' as const,
  },
  {
    step: 'Stage 02 · Patch Extraction',
    title: 'Sliding-Window Overlapping Tiling (256×256, Stride 128)',
    what: 'Standard non-overlapping grids split crater rims, boulders, and deep shadows right across patch borders—giving downstream models incomplete shapes.',
    how: [
      'Slides a 256×256 window across each strip at a 128-pixel stride (50% horizontal and vertical overlap).',
      'Ensures features lying on the boundary of one tile appear closer to the center of a neighboring tile.',
      'Records exact pixel offsets (x, y) and local bounding boxes so every patch maps back to its original position.',
    ],
    art: 'grid-mesh' as const,
  },
  {
    step: 'Stage 03 · Mask Generation',
    title: 'Automated Shadow Masks (Otsu + Morphology)',
    what: 'Manually outlining shadow regions across thousands of lunar patches is impractical. Lunar surfaces have sharp sunlit-versus-dark contrast, making automatic binarization a practical first pass.',
    how: [
      'Applies Otsu thresholding (via OpenCV / scikit-image) to compute an adaptive split between bright regolith and shadow pixels.',
      'Applies morphological opening to suppress isolated bright speckle noise and closing to fill tiny pinholes inside real shadow blobs.',
      'Outputs binary shadow masks as automated supervision (explicitly not benchmarked against manually annotated ground truth).',
    ],
    art: 'corner-arc' as const,
  },
  {
    step: 'Stage 04 · Provenance & Export',
    title: 'PDS3/PDS4 XML Propagation into Structured HDF5',
    what: 'A vision patch loses scientific value once its coordinates and acquisition metadata are discarded. Downstream remote-sensing research needs traceable data.',
    how: [
      'Parses PDS3/PDS4 XML headers to extract core strip-level metadata and spatial parameters.',
      'Propagates updated per-tile offsets, bounding information, and shadow-area summary statistics alongside each patch.',
      'Organizes paired images, binary masks, and aligned metadata tables inside structured HDF5 files for reproducible Python / ML loading.',
    ],
    art: 'grid-mesh' as const,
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
    body: 'A fixed non-overlapping grid slices crater rims and shadow edges in half at patch borders. Overlapping by 128 pixels increases patch count, but keeps boundary features intact for downstream detection or segmentation.',
  },
  {
    verb: 'Automated',
    title: 'Why Otsu thresholding with morphological cleanup?',
    body: 'Hand-labeling thousands of lunar patches is impractical. Lunar imagery has strong sunlit-versus-shadow contrast, so Otsu finds a threshold automatically while opening/closing cleans small sensor speckle.',
  },
  {
    verb: 'Preserved',
    title: 'Why propagate XML metadata to every tile?',
    body: 'Slicing an orbital strip without updating its coordinates breaks scientific traceability. Propagating offsets and bounds keeps every patch linked back to its source PDS product.',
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

      {/* Main Content */}
      <div className={`${THEME_CLASSES.container} pt-9 sm:pt-12 space-y-11 sm:space-y-14`}>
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
                each tile’s spatial metadata, and packages structured data ready for downstream ML.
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

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs font-medium px-3 py-1.5 rounded-md bg-[#1a1a1d] border border-white/[0.1] text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Reference-Inspired Monochrome Bento Overview Grid */}
        <section aria-label="Pipeline snapshot" className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Tall Left Feature Card */}
          <div className="bento-wire-card md:col-span-4 p-6 flex flex-col justify-between min-h-[290px] md:min-h-[340px]">
            <BentoWireframeArt variant="tall-frame" />
            <div className="relative z-10 space-y-2.5 max-w-[26ch]">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 block">
                Core Problem Solved
              </span>
              <h2 className="font-display text-2xl sm:text-[26px] font-bold text-white leading-[1.16] tracking-tight">
                Raw Orbital Strips to ML-Ready Patches
              </h2>
              <p className="text-xs sm:text-[13.5px] text-zinc-400 leading-relaxed pt-1">
                Automates tiling, shadow masking, and XML spatial tracking without manual cropping or broken coordinates.
              </p>
            </div>
          </div>

          {/* Right Nested Grid (2 Top + 1 Wide Bottom) */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Top-Left Metric Card (256x256) */}
            <div className="bento-wire-card p-6 flex flex-col justify-end min-h-[168px]">
              <BentoWireframeArt variant="pill-bars" />
              <div className="relative z-10 space-y-1 pt-12">
                <span className="font-display text-4xl font-bold text-white tracking-tight tabular-nums block">
                  256×256
                </span>
                <p className="text-xs sm:text-[13px] text-zinc-400">
                  Patch size with <span className="text-zinc-200 font-mono">128 px</span> sliding stride.
                </p>
              </div>
            </div>

            {/* Top-Right Dial Card (50% Overlap) */}
            <div className="bento-wire-card p-6 flex flex-col justify-end min-h-[168px]">
              <BentoWireframeArt variant="dial-ticks" />
              <div className="relative z-10 space-y-1 pt-14">
                <span className="font-display text-2xl font-bold text-white tracking-tight block">
                  50% Overlap
                </span>
                <p className="text-xs sm:text-[13px] text-zinc-400">
                  Keeps crater rims and shadow boundaries intact across tile edges.
                </p>
              </div>
            </div>

            {/* Wide Bottom Card (XML -> HDF5) */}
            <div className="bento-wire-card sm:col-span-2 p-6 min-h-[156px] flex flex-col justify-between">
              <BentoWireframeArt variant="stacked-sheets" />
              <div className="relative z-10 max-w-md space-y-1.5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Parse, Propagate, Package
                </h3>
                <p className="text-xs sm:text-[13.5px] text-zinc-300/90 leading-relaxed">
                  Reads PDS3/PDS4 XML headers, recalculates per-tile pixel offsets and shadow stats, and writes paired images, masks, and metadata into structured HDF5.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Visual 5-Step Pipeline Flow */}
        <section className="space-y-4 border-t border-white/[0.07] pt-10">
          <div className="space-y-1">
            <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider block">
              01 · Workflow at a Glance
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              How the Pipeline Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {PIPELINE_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="bento-wire-card p-4 flex flex-col gap-2.5 min-h-[152px]"
                >
                  <BentoWireframeArt variant={step.art} />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-amber-300 font-semibold">
                      {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-zinc-300 shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="relative z-10 font-display text-[15px] font-semibold text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="relative z-10 text-xs text-zinc-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How It Is Built — Stage-by-Stage Engineering Explanation (Recruiter-Focused) */}
        <section className="space-y-5 border-t border-white/[0.07] pt-10">
          <div className="space-y-1.5 max-w-3xl">
            <span className="font-mono text-xs text-blue-400 uppercase tracking-wider block">
              02 · Implementation Deep Dive
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              How I Built the Pipeline
            </h2>
            <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
              A clear breakdown of the four engineering stages turning raw scientific planetary imagery into structured computer-vision training data.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {BUILD_STAGES.map((stage) => (
              <div key={stage.step} className="bento-wire-card p-5 sm:p-6 space-y-3.5">
                <BentoWireframeArt variant={stage.art} />
                <div className="relative z-10 space-y-1">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 block">
                    {stage.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {stage.title}
                  </h3>
                </div>

                <p className="relative z-10 text-[13.5px] text-zinc-300 leading-relaxed">
                  {stage.what}
                </p>

                <ul className="relative z-10 space-y-2 text-xs sm:text-[13.5px] text-zinc-400 leading-relaxed pt-1 border-t border-white/[0.07]">
                  {stage.how.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-300 shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Technical Specification Sheets */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              Technical Specification Sheets
            </h2>
            <span className="text-xs font-mono text-zinc-500">Select topic</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {SPEC_SHEETS.map((sheet) => {
              const active = sheet.id === activeSheetId;
              return (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => setActiveSheetId(sheet.id)}
                  className={`bento-wire-card p-4 sm:p-5 text-left flex flex-col justify-between gap-2 cursor-pointer ${
                    active ? '!border-blue-400/60 !bg-[#1c2130]' : ''
                  }`}
                >
                  <div className="relative z-10">
                    <span className="font-display text-sm sm:text-[15px] font-semibold text-white block leading-tight">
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
                    className={`relative z-10 pt-2 border-t text-[11px] font-mono font-medium tabular-nums ${
                      active ? 'border-white/15 text-blue-200' : 'border-white/[0.07] text-zinc-400'
                    }`}
                  >
                    {sheet.metric}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bento-wire-card p-5 sm:p-6 space-y-3">
            <BentoWireframeArt variant="corner-arc" />
            <h3 className="relative z-10 font-display text-base sm:text-lg font-semibold text-white">
              {activeSheet.label}
            </h3>
            <ul className="relative z-10 space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-zinc-300">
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
            {ENGINEERING_DECISIONS.map((d, idx) => (
              <div key={d.title} className="bento-wire-card p-5 space-y-2 min-h-[168px]">
                <BentoWireframeArt variant={idx === 1 ? 'grid-mesh' : 'corner-arc'} />
                <span className="relative z-10 font-mono text-[11px] uppercase tracking-wider text-zinc-300 block">
                  {d.verb}
                </span>
                <h3 className="relative z-10 font-display text-[15.5px] font-semibold text-white leading-snug">
                  {d.title}
                </h3>
                <p className="relative z-10 text-sm text-zinc-400 leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Scope & Honesty Note */}
        <section className="bento-wire-card px-5 py-4 space-y-1.5 max-w-4xl">
          <span className="relative z-10 font-mono text-[11px] uppercase tracking-wider text-zinc-400 block">
            Scope &amp; Verification Note
          </span>
          <p className="relative z-10 text-xs sm:text-[13.5px] text-zinc-300 leading-relaxed">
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
            className="bento-wire-card group p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
          >
            <div className="relative z-10 min-w-0">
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
            className="bento-wire-card group p-5 text-right flex items-center justify-end gap-4 cursor-pointer"
          >
            <div className="relative z-10 min-w-0">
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
