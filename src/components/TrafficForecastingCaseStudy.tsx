import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FlaskConical,
  Github,
  Info,
  Layers,
  Users,
} from 'lucide-react';
import { ResearchProject } from '../data/portfolioData';
import { THEME_CLASSES } from '../theme/cardTheme';
import { BentoWireframeArt } from './BentoWireframeArt';

interface TrafficForecastingCaseStudyProps {
  project: ResearchProject;
  prevProject: ResearchProject;
  nextProject: ResearchProject;
  onBack: () => void;
  onSelectProject: (project: ResearchProject) => void;
}

type ArchTabId = 'unet' | 'convlstm' | 'diffusion';
type MetricChartView = 'combined' | 'volume' | 'speed';

const OVERVIEW_SPECS = [
  { value: '495 × 436', label: 'Spatial Grid' },
  { value: '100 m × 100 m', label: 'Pixel Resolution' },
  { value: '5 min', label: 'Temporal Step' },
  { value: '12 → 6', label: 'Frames (60m → 30m)' },
  { value: '50 / 7 / 14', label: 'Berlin Days (Tr/Val/Te)' },
  { value: '322', label: 'Test Windows' },
] as const;

const BERLIN_TEST_ROWS = [
  {
    model: 'U-Net',
    target: 'Volume',
    roadMae: '0.0261',
    roadRmse: '0.0691',
    roadR2: '0.1538',
    wholeMapMae: '0.0011',
    bestMae: false,
    bestRmse: false,
    bestR2: false,
    bestWhole: true,
    note: 'Baseline',
  },
  {
    model: 'U-Net',
    target: 'Speed',
    roadMae: '0.0874',
    roadRmse: '0.1306',
    roadR2: '0.6743',
    wholeMapMae: '0.0276',
    bestMae: true,
    bestRmse: true,
    bestR2: true,
    bestWhole: true,
    note: 'Baseline',
  },
  {
    model: 'U-Net + Diffusion (mean of 3)',
    target: 'Volume',
    roadMae: '0.0302',
    roadRmse: '0.0674',
    roadR2: '0.1959',
    wholeMapMae: '0.0092',
    bestMae: false,
    bestRmse: true,
    bestR2: true,
    bestWhole: false,
    note: 'Exploratory refiner',
  },
  {
    model: 'U-Net + Diffusion (mean of 3)',
    target: 'Speed',
    roadMae: '0.1186',
    roadRmse: '0.1574',
    roadR2: '0.5265',
    wholeMapMae: '0.0370',
    bestMae: false,
    bestRmse: false,
    bestR2: false,
    bestWhole: false,
    note: 'Exploratory refiner',
  },
  {
    model: 'ConvLSTM',
    target: 'Volume',
    roadMae: '0.0234',
    roadRmse: 'Not reported',
    roadRmseMissing: true,
    roadR2: 'Not reported',
    roadR2Missing: true,
    wholeMapMae: 'Not reported',
    wholeMapMissing: true,
    bestMae: true,
    bestRmse: false,
    bestR2: false,
    bestWhole: false,
    note: 'Hansika Mittal',
  },
  {
    model: 'ConvLSTM',
    target: 'Speed',
    roadMae: '0.1065',
    roadRmse: 'Not reported',
    roadRmseMissing: true,
    roadR2: 'Not reported',
    roadR2Missing: true,
    wholeMapMae: 'Not reported',
    wholeMapMissing: true,
    bestMae: false,
    bestRmse: false,
    bestR2: false,
    bestWhole: false,
    note: 'Hansika Mittal',
  },
] as const;

const CHART_DATA: Record<
  MetricChartView,
  {
    caption: string;
    max: number;
    bars: { label: string; value: number; display: string; color: string; tag?: string }[];
  }
> = {
  combined: {
    caption: 'Arithmetic average of Volume and Speed Road MAE (lower is better).',
    max: 0.085,
    bars: [
      { label: 'U-Net (Baseline)', value: 0.0568, display: '0.0568', color: 'bg-blue-500', tag: 'Best avg' },
      { label: 'ConvLSTM (Hansika Mittal)', value: 0.065, display: '0.0650', color: 'bg-emerald-500' },
      { label: 'U-Net + Diffusion (mean of 3)', value: 0.0744, display: '0.0744', color: 'bg-amber-500' },
    ],
  },
  volume: {
    caption: 'Road-masked Volume MAE across 322 Berlin test windows (lower is better).',
    max: 0.036,
    bars: [
      { label: 'ConvLSTM (Hansika Mittal)', value: 0.0234, display: '0.0234', color: 'bg-emerald-500', tag: 'Lowest' },
      { label: 'U-Net (Baseline)', value: 0.0261, display: '0.0261', color: 'bg-blue-500' },
      { label: 'U-Net + Diffusion (mean of 3)', value: 0.0302, display: '0.0302', color: 'bg-amber-500' },
    ],
  },
  speed: {
    caption: 'Road-masked Speed MAE across 322 Berlin test windows (lower is better).',
    max: 0.135,
    bars: [
      { label: 'U-Net (Baseline)', value: 0.0874, display: '0.0874', color: 'bg-blue-500', tag: 'Lowest' },
      { label: 'ConvLSTM (Hansika Mittal)', value: 0.1065, display: '0.1065', color: 'bg-emerald-500' },
      { label: 'U-Net + Diffusion (mean of 3)', value: 0.1186, display: '0.1186', color: 'bg-amber-500' },
    ],
  },
};

const DIFFUSION_SAMPLES = [
  { label: 'Single sample', vol: 0.0354, spd: 0.1468, avg: '0.0911', note: 'Highest variance' },
  { label: 'Median of 3 samples', vol: 0.0305, spd: 0.1252, avg: '0.0779', note: 'Improves on single' },
  { label: 'Mean of 3 samples', vol: 0.0302, spd: 0.1186, avg: '0.0744', note: 'Best diffusion output' },
  { label: 'U-Net baseline (ref)', vol: 0.0261, spd: 0.0874, avg: '0.0568', note: 'Still beats all diffusion runs', isRef: true },
] as const;

const SECTION_LINKS = [
  { id: 'tf-problem', label: 'Problem' },
  { id: 'tf-architectures', label: 'Architectures' },
  { id: 'tf-engineering', label: 'Engineering' },
  { id: 'tf-results', label: 'Results' },
  { id: 'tf-failure', label: 'Failure Analysis' },
  { id: 'tf-generalization', label: 'Cross-City' },
  { id: 'tf-contributions', label: 'Contributions' },
  { id: 'tf-lessons', label: 'Lessons' },
] as const;

const ARCHITECTURE_TABS: Record<
  ArchTabId,
  {
    eyebrow: string;
    title: string;
    owner: string;
    ownerTone: 'self' | 'collab';
    hypothesis: string;
    howItWorks: string[];
    role: string;
  }
> = {
  unet: {
    eyebrow: 'Experiment 1 · Spatial Baseline',
    title: 'U-Net',
    owner: 'Built & trained by Ananda Jana',
    ownerTone: 'self',
    hypothesis:
      'Can a multiscale spatial encoder-decoder accurately predict 30 minutes of traffic by treating the 12 historical frames as stacked input channels?',
    howItWorks: [
      'Encoder-decoder architecture extracts hierarchical spatial context across the 495 × 436 road grid.',
      'Skip connections preserve fine road-level geometry and intersection boundaries lost during downsampling.',
      'Historical 12-frame sequence is stacked directly as input channels — fast and spatially crisp, with no explicit recurrent state.',
      'Produces a single deterministic forecast, which also serves later as the frozen conditioning baseline for residual diffusion.',
    ],
    role: 'Deterministic baseline and conditioning anchor for Experiment 3.',
  },
  convlstm: {
    eyebrow: 'Experiment 2 · Explicit Temporal Memory',
    title: 'ConvLSTM',
    owner: 'Designed & trained by Hansika Mittal',
    ownerTone: 'collab',
    hypothesis:
      'Would processing historical frames sequentially and maintaining hidden spatial memory outperform treating time steps as stacked channels?',
    howItWorks: [
      'Replaces stacked-channel fusion with convolutional recurrent cells that step sequentially through the 12 historical frames.',
      'Hidden state carries spatiotemporal congestion memory forward while preserving spatial structure on the grid.',
      'Directly contrasts explicit temporal recurrence against U-Net’s purely spatial channel-stacking formulation.',
    ],
    role: 'Independent temporal-memory benchmark (collaborator-led architecture & training).',
  },
  diffusion: {
    eyebrow: 'Experiment 3 · Probabilistic Residual Refinement',
    title: 'Conditional Residual Diffusion',
    owner: 'Built & trained by Ananda Jana',
    ownerTone: 'self',
    hypothesis:
      'Can a conditional denoiser learn the distribution of the frozen U-Net’s residual errors to sharpen conservative forecasts and explore plausible alternative futures?',
    howItWorks: [
      'Deterministic MAE-trained baselines can be conservative when multiple plausible futures exist, yet generating full 495 × 436 traffic maps from scratch is costly.',
      'U-Net weights were frozen so the diffusion model focuses solely on modelling residual errors (ground truth minus U-Net forecast).',
      'Uses a cosine noise schedule with a velocity-prediction (v-prediction) objective and a conditional denoiser.',
      'Conditioned on the frozen U-Net forecast, the last two historical frames, and the diffusion timestep.',
      'Trained on 128 × 128 road-biased crops (batch size 8, Adam + cosine LR decay, EMA weights). Evaluated with 20 DDIM sampling steps and 3 samples.',
    ],
    role: 'Exploratory generative refiner testing whether residual correction beats a strong deterministic baseline.',
  },
};

export function TrafficForecastingCaseStudy({
  project,
  prevProject,
  nextProject,
  onBack,
  onSelectProject,
}: TrafficForecastingCaseStudyProps) {
  const [activeArch, setActiveArch] = useState<ArchTabId>('unet');
  const [chartView, setChartView] = useState<MetricChartView>('combined');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 138;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const currentArch = ARCHITECTURE_TABS[activeArch];
  const currentChart = CHART_DATA[chartView];

  return (
    <article className="min-h-[calc(100vh-72px)] bg-[#09090B] text-[#FAFAFA] pb-20">
      {/* Sticky Sub-Header Back Bar + Compact Section Jump Links */}
      <div className="sticky top-16 lg:top-[72px] z-30 bg-[#09090B]/95 backdrop-blur-md border-b border-white/[0.08]">
        <div
          className={`${THEME_CLASSES.container} py-3 flex flex-wrap items-center justify-between gap-3`}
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

            <nav
              aria-label="Case study sections"
              className="hidden xl:flex items-center gap-1 text-xs"
            >
              {SECTION_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="px-2.5 py-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/[0.07] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
            </nav>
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

      {/* Main Research Case Study */}
      <div className={`${THEME_CLASSES.container} pt-9 sm:pt-12 space-y-12 sm:space-y-16`}>
        {/* A. RESEARCH OVERVIEW / HERO */}
        <header className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="max-w-4xl space-y-3.5 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-mono">
                <span className="text-blue-400">
                  {project.index}. Research Case Study · Traffic4Cast 2021
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-zinc-300 tabular-nums">Berlin (Primary City)</span>
                <span aria-hidden="true" className="text-zinc-600 hidden sm:inline">·</span>
                <span className="text-zinc-400">Collaborative w/ Hansika Mittal</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.025em] text-white leading-[1.09] [text-wrap:balance]">
                {project.title}
              </h1>

              <p className="text-[15.5px] sm:text-[17px] leading-[1.68] text-zinc-300 max-w-[68ch]">
                A controlled empirical comparison of three modelling paradigms—spatial CNNs (U-Net),
                explicit temporal memory (ConvLSTM), and conditional residual diffusion—on real
                high-resolution urban traffic grids.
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

          {/* Central Research Question */}
          <div className="rounded-xl border border-blue-500/25 bg-blue-500/[0.06] px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-3.5 max-w-4xl">
            <Compass className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-blue-300 block">
                Central Research Question
              </span>
              <p className="font-display text-base sm:text-lg font-medium text-white leading-snug">
                Can explicit temporal modelling or probabilistic residual refinement improve deterministic traffic forecasting?
              </p>
            </div>
          </div>

          {/* Compact Experimental Overview Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {OVERVIEW_SPECS.map((spec, idx) => (
              <div
                key={spec.label}
                className="bento-wire-card px-3.5 py-3.5"
              >
                <BentoWireframeArt variant={idx % 2 === 0 ? 'corner-arc' : 'grid-mesh'} className="opacity-65" />
                <span className="relative z-10 font-mono text-[15px] sm:text-base font-semibold text-white block tabular-nums">
                  {spec.value}
                </span>
                <span className="relative z-10 text-[11px] text-zinc-400 block mt-0.5 leading-snug">
                  {spec.label}
                </span>
              </div>
            ))}
          </div>

          {/* Narrative Progression Indicator */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11px] font-mono text-zinc-500 pt-1">
            <span>Problem</span>
            <span aria-hidden="true">→</span>
            <span>Hypothesis</span>
            <span aria-hidden="true">→</span>
            <span>Architecture</span>
            <span aria-hidden="true">→</span>
            <span>Experimental Design</span>
            <span aria-hidden="true">→</span>
            <span className="text-zinc-200">Results</span>
            <span aria-hidden="true">→</span>
            <span className="text-amber-300">Failure Analysis</span>
            <span aria-hidden="true">→</span>
            <span>Lessons</span>
            <span aria-hidden="true">→</span>
            <span>Future Directions</span>
          </div>
        </header>

        {/* B. PROBLEM FORMULATION */}
        <section id="tf-problem" className="scroll-mt-36 space-y-6 border-t border-white/[0.07] pt-10">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-xs text-blue-400 uppercase tracking-wider block">
              01 · Problem Formulation
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              What Were We Actually Predicting?
            </h2>
            <p className="text-[15px] sm:text-base text-zinc-300 leading-relaxed">
              Given <strong className="text-white font-semibold">60 minutes of historical traffic</strong>{' '}
              (12 frames at 5-minute intervals), predict <strong className="text-white font-semibold">traffic volume and speed for the next 30 minutes</strong>{' '}
              (6 future frames) across a city-scale 495 × 436 grid.
            </p>
          </div>

          {/* Clean Input-to-Output Task Diagram */}
          <div className="rounded-xl bg-[#111114] border border-white/[0.09] p-5 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 items-center">
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.08] p-4 space-y-1.5">
                <span className="font-mono text-[11px] text-blue-300 uppercase tracking-wider block">
                  Input Window
                </span>
                <span className="font-display text-lg font-semibold text-white block tabular-nums">
                  12 Frames · 60 min
                </span>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Normalized Volume &amp; Speed (/ 255) + 4-channel one-hot heading representation on 495 × 436 grid.
                </p>
              </div>

              <ArrowRight className="w-5 h-5 text-zinc-500 mx-auto rotate-90 md:rotate-0 shrink-0" aria-hidden="true" />

              <div className="rounded-lg bg-blue-500/[0.08] border border-blue-400/25 p-4 space-y-1.5 text-center">
                <span className="font-mono text-[11px] text-blue-300 uppercase tracking-wider block">
                  Investigated Models
                </span>
                <span className="font-display text-base font-semibold text-white block">
                  U-Net · ConvLSTM · Diffusion
                </span>
                <p className="text-xs text-zinc-300/90 leading-relaxed">
                  Road-masked evaluation separates active transit corridors from empty background.
                </p>
              </div>

              <ArrowRight className="w-5 h-5 text-zinc-500 mx-auto rotate-90 md:rotate-0 shrink-0" aria-hidden="true" />

              <div className="rounded-lg bg-white/[0.03] border border-white/[0.08] p-4 space-y-1.5">
                <span className="font-mono text-[11px] text-emerald-300 uppercase tracking-wider block">
                  Target Horizon
                </span>
                <span className="font-display text-lg font-semibold text-white block tabular-nums">
                  6 Frames · 30 min
                </span>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Future Traffic Volume &amp; Speed maps at 100 m × 100 m spatial resolution per pixel.
                </p>
              </div>
            </div>
          </div>

          {/* Why It Is Hard */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {[
              {
                title: 'Road-Constrained Spatial Structure',
                body: 'Traffic moves strictly along connected road corridors, so congestion propagates along network topology rather than isotropic neighborhoods.',
              },
              {
                title: '91–94% Sparse Zero Background',
                body: 'Roughly 91–94% of grid pixels are zero (parks, rivers, non-road land). Unmasked whole-map metrics reward predicting zeros on empty space.',
              },
              {
                title: 'Volume vs. Speed Asymmetry',
                body: 'Sparse count-like traffic volume behaves very differently from continuous corridor speed — making a single uniform error metric misleading.',
              },
              {
                title: 'Misleading Whole-Map Scores',
                body: 'A model can post tiny whole-map MAE while still missing peak congestion on roads, or leak false noise into empty areas that road-only MAE ignores.',
              },
              {
                title: 'Unobserved External Disruptions',
                body: 'Historical traffic frames alone cannot observe accidents, road closures, weather shifts, or sudden public events driving non-routine spikes.',
              },
              {
                title: 'Multi-Modal Future Uncertainty',
                body: 'A single deterministic regression trained with MAE averages over plausible congestion outcomes rather than expressing alternative futures.',
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="bento-wire-card p-4 sm:p-5 space-y-1.5"
              >
                <BentoWireframeArt variant={idx % 2 === 0 ? 'corner-arc' : 'grid-mesh'} className="opacity-80" />
                <h3 className="relative z-10 font-display text-[15px] font-semibold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="relative z-10 text-[13px] text-zinc-400 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* C. EXPERIMENTAL STRATEGY: WHY THESE THREE ARCHITECTURES? */}
        <section id="tf-architectures" className="scroll-mt-36 space-y-6 border-t border-white/[0.07] pt-10">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-xs text-blue-400 uppercase tracking-wider block">
              02 · Experimental Strategy
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Why These Three Architectures?
            </h2>
            <p className="text-[15px] text-zinc-400 leading-relaxed">
              Each experiment was chosen to isolate one modelling hypothesis—from purely spatial
              channel stacking, to explicit recurrent temporal memory, to probabilistic residual
              refinement.
            </p>
          </div>

          {/* Interactive Architecture Switcher */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(
              [
                { id: 'unet', num: '01', name: 'U-Net', sub: 'Spatial baseline · Ananda Jana' },
                { id: 'convlstm', num: '02', name: 'ConvLSTM', sub: 'Temporal memory · Hansika Mittal' },
                { id: 'diffusion', num: '03', name: 'Residual Diffusion', sub: 'Generative refiner · Ananda Jana' },
              ] as const
            ).map((tab) => {
              const active = activeArch === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveArch(tab.id)}
                  className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    active
                      ? 'bg-[#161a26] border-blue-400/55 shadow-[0_10px_28px_-14px_rgba(37,99,235,0.65)]'
                      : 'bg-[#111114] border-white/[0.09] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-[11px] ${active ? 'text-blue-300' : 'text-zinc-500'}`}>
                      Experiment {tab.num}
                    </span>
                    <span
                      className={`text-[10.5px] font-mono px-2 py-0.5 rounded-full border ${
                        tab.id === 'convlstm'
                          ? 'border-emerald-500/30 text-emerald-300 bg-emerald-500/[0.07]'
                          : 'border-blue-500/30 text-blue-300 bg-blue-500/[0.07]'
                      }`}
                    >
                      {tab.id === 'convlstm' ? 'Collaborator' : 'My Work'}
                    </span>
                  </div>
                  <div>
                    <span className="font-display text-lg font-bold text-white block leading-tight">
                      {tab.name}
                    </span>
                    <span className="text-xs text-zinc-400 block mt-0.5">{tab.sub}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Architecture Detail Panel */}
          <div className="rounded-xl bg-[#111114] border border-white/[0.1] p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-blue-400 block">
                  {currentArch.eyebrow}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {currentArch.title}
                </h3>
              </div>
              <span
                className={`font-mono text-xs px-3 py-1 rounded-full border ${
                  currentArch.ownerTone === 'collab'
                    ? 'border-emerald-400/30 bg-emerald-500/[0.08] text-emerald-200'
                    : 'border-blue-400/30 bg-blue-500/[0.08] text-blue-200'
                }`}
              >
                {currentArch.owner}
              </span>
            </div>

            <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] p-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 block mb-1">
                Core Hypothesis
              </span>
              <p className="text-sm sm:text-[15px] text-zinc-100 leading-relaxed">
                {currentArch.hypothesis}
              </p>
            </div>

            <ul className="space-y-2.5 text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
              {currentArch.howItWorks.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="text-xs font-mono text-zinc-400 pt-2 border-t border-white/[0.07]">
              Role in study: <span className="text-zinc-200">{currentArch.role}</span>
            </p>
          </div>

          {/* Concise Residual Diffusion Intuition Diagram */}
          <div className="rounded-xl bg-[#0e1017] border border-white/[0.09] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-sm sm:text-base font-semibold text-white">
                How Conditional Residual Diffusion Works (Intuition)
              </span>
              <span className="font-mono text-[11px] text-zinc-400">
                Cosine schedule · v-prediction · 20 DDIM steps · 3 samples
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1.2fr_auto_1.2fr_auto_1fr] gap-3 items-stretch">
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.08] p-3.5 space-y-1">
                <span className="font-mono text-[10.5px] text-zinc-400 uppercase tracking-wider block">
                  Conditioning Inputs
                </span>
                <ul className="text-xs text-zinc-200 space-y-1">
                  <li>· Frozen U-Net forecast (ŷ)</li>
                  <li>· Last 2 historical frames</li>
                  <li>· Diffusion timestep</li>
                </ul>
              </div>

              <ArrowRight className="w-4 h-4 text-zinc-500 self-center mx-auto rotate-90 md:rotate-0 shrink-0" aria-hidden="true" />

              <div className="rounded-lg bg-blue-500/[0.08] border border-blue-400/25 p-3.5 space-y-1">
                <span className="font-mono text-[10.5px] text-blue-300 uppercase tracking-wider block">
                  Residual Denoiser
                </span>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  Learns the distribution of U-Net residual errors (ground truth − ŷ) instead of generating full city maps from scratch.
                </p>
              </div>

              <ArrowRight className="w-4 h-4 text-zinc-500 self-center mx-auto rotate-90 md:rotate-0 shrink-0" aria-hidden="true" />

              <div className="rounded-lg bg-amber-500/[0.07] border border-amber-400/25 p-3.5 space-y-1">
                <span className="font-mono text-[10.5px] text-amber-300 uppercase tracking-wider block">
                  Corrected Outputs
                </span>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  Adds 3 sampled corrections (ŷ + Δŷ) to compare single, mean, and median predictions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* D. EXPERIMENTAL ENGINEERING */}
        <section id="tf-engineering" className="scroll-mt-36 space-y-6 border-t border-white/[0.07] pt-10">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-xs text-blue-400 uppercase tracking-wider block">
              03 · Experimental Engineering
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Decisions That Mattered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bento-wire-card p-5 space-y-3">
              <BentoWireframeArt variant="grid-mesh" className="opacity-70" />
              <div className="relative z-10 flex items-center gap-2 text-white font-display font-semibold text-base">
                <Layers className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>Data Engineering</span>
              </div>
              <ul className="relative z-10 space-y-2 text-[13.5px] text-zinc-300 leading-relaxed">
                <li>· Daily HDF5 traffic grid files from Traffic4Cast 2021 Berlin.</li>
                <li>· Original split: 285 train / 7 val / 72 test days; sampled subset: <strong className="text-white">50 / 7 / 14 days</strong>.</li>
                <li>· Seeded, weekday-balanced sampling with <strong className="text-white">no day shared between splits</strong>.</li>
                <li>· 12-frame historical input windows paired with 6-frame future targets.</li>
                <li>· Volume &amp; speed normalized by 255; 4-channel one-hot heading representation.</li>
                <li>· Explicit road-mask generation separating valid roads from empty pixels.</li>
              </ul>
            </div>

            <div className="bento-wire-card p-5 space-y-3">
              <BentoWireframeArt variant="corner-arc" className="opacity-75" />
              <div className="relative z-10 flex items-center gap-2 text-white font-display font-semibold text-base">
                <FlaskConical className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Evaluation Design</span>
              </div>
              <ul className="relative z-10 space-y-2 text-[13.5px] text-zinc-300 leading-relaxed">
                <li>· Primary metrics computed on <strong className="text-white">road-masked pixels only</strong>: MAE, RMSE, and R².</li>
                <li>· Prevents the 91–94% empty background from hiding real forecasting errors along active roads.</li>
                <li>· <strong className="text-white">Whole-map MAE</strong> reported alongside road metrics to catch false predictions leaking into non-road areas.</li>
                <li>· Final Berlin test metrics (322 windows) kept strictly separate from validation decisions.</li>
              </ul>
            </div>

            <div className="bento-wire-card p-5 space-y-3">
              <BentoWireframeArt variant="stacked-sheets" className="opacity-65" />
              <div className="relative z-10 flex items-center gap-2 text-white font-display font-semibold text-base">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>Training &amp; Optimization</span>
              </div>
              <ul className="relative z-10 space-y-2 text-[13.5px] text-zinc-300 leading-relaxed">
                <li>· Diffusion trained on <strong className="text-white">128 × 128 road-biased crops</strong> so updates focus on informative road regions.</li>
                <li>· Batch size 8 with Adam optimizer and cosine learning-rate decay.</li>
                <li>· Exponential Moving Average (EMA) weights maintained for sampling stability.</li>
                <li>· Cosine noise schedule, velocity-prediction objective, and 20 DDIM sampling steps (3 samples per test window).</li>
              </ul>
            </div>
          </div>
        </section>

        {/* E. RESULTS (HIGHEST VISUAL PRIORITY) */}
        <section id="tf-results" className="scroll-mt-36 space-y-7 border-t border-white/[0.07] pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <span className="font-mono text-xs text-emerald-400 uppercase tracking-wider block">
                04 · Quantitative Results · Final Berlin Test Set
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                What the Experiments Actually Showed
              </h2>
              <p className="text-[15px] text-zinc-400 leading-relaxed">
                Final Berlin test evaluation across <strong className="text-white">322 test windows</strong> (distinct from validation). Combined averages reflect the arithmetic mean of Volume and Speed Road MAE.
              </p>
            </div>

            <span className="font-mono text-xs px-3 py-1.5 rounded-full border border-white/15 bg-[#111114] text-zinc-200 whitespace-nowrap">
              322 Berlin Test Windows
            </span>
          </div>

          {/* Key Quantitative Findings Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bento-wire-card p-6 space-y-1.5 min-h-[172px] flex flex-col justify-end">
              <BentoWireframeArt variant="pill-bars" />
              <div className="relative z-10 space-y-1 pt-10">
                <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300 block">
                  Lowest Volume Road MAE
                </span>
                <span className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums block">
                  0.0234
                </span>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  ConvLSTM (Hansika Mittal) beat U-Net (<span className="font-mono">0.0261</span>) and Diffusion (<span className="font-mono">0.0302</span>) on volume MAE. Other ConvLSTM metrics were not reported.
                </p>
              </div>
            </div>

            <div className="bento-wire-card p-6 space-y-1.5 min-h-[172px] flex flex-col justify-end">
              <BentoWireframeArt variant="dial-ticks" />
              <div className="relative z-10 space-y-1 pt-12">
                <span className="font-mono text-[11px] uppercase tracking-wider text-blue-300 block">
                  Lowest Speed Road MAE
                </span>
                <span className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums block">
                  0.0874
                </span>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  U-Net baseline clearly outperformed ConvLSTM (<span className="font-mono">0.1065</span>) and U-Net + Diffusion (<span className="font-mono">0.1186</span>) on speed.
                </p>
              </div>
            </div>

            <div className="bento-wire-card p-6 space-y-1.5 min-h-[172px] flex flex-col justify-end">
              <BentoWireframeArt variant="pill-bars" className="opacity-80" />
              <div className="relative z-10 space-y-1 pt-10">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300 block">
                  Best Combined Avg MAE
                </span>
                <span className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums block">
                  0.0568
                </span>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  U-Net leads overall average (Volume &amp; Speed), ahead of ConvLSTM (<span className="font-mono">0.0650</span>) and U-Net + Diffusion (<span className="font-mono">0.0744</span>).
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Road MAE Visual Comparison Chart (100% Exact Data) */}
          <div className="rounded-xl bg-[#111114] border border-white/[0.09] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                  Road-Masked MAE Comparison (Lower is Better)
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">{currentChart.caption}</p>
              </div>
              <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-lg border border-white/[0.08]">
                {(
                  [
                    { id: 'combined', label: 'Combined Avg' },
                    { id: 'volume', label: 'Volume' },
                    { id: 'speed', label: 'Speed' },
                  ] as const
                ).map((item) => {
                  const active = chartView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setChartView(item.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              {currentChart.bars.map((bar) => {
                const widthPct = Math.min(100, (bar.value / currentChart.max) * 100);
                return (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3 text-xs sm:text-[13px]">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-zinc-200 font-medium truncate">{bar.label}</span>
                        {bar.tag && (
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/[0.08] text-zinc-200 border border-white/10 shrink-0">
                            {bar.tag}
                          </span>
                        )}
                      </div>
                      <span className="font-mono font-semibold text-white tabular-nums shrink-0">
                        {bar.display}
                      </span>
                    </div>
                    <div className="h-3.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${bar.color} transition-all duration-300`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Complete Final Berlin Test Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="font-display text-lg font-semibold text-white">
                Final Berlin Test Metrics (322 Windows)
              </h3>
              <span className="text-xs font-mono text-zinc-500">
                U-Net does not win every individual metric
              </span>
            </div>

            <div className="rounded-xl border border-white/[0.1] overflow-x-auto bg-[#111114]">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-white/[0.04] text-zinc-400 font-mono text-xs border-b border-white/[0.08]">
                  <tr>
                    <th className="p-3.5 sm:p-4 font-medium">Model</th>
                    <th className="p-3.5 sm:p-4 font-medium">Target</th>
                    <th className="p-3.5 sm:p-4 font-medium text-right">Road MAE ↓</th>
                    <th className="p-3.5 sm:p-4 font-medium text-right">Road RMSE ↓</th>
                    <th className="p-3.5 sm:p-4 font-medium text-right">Road R² ↑</th>
                    <th className="p-3.5 sm:p-4 font-medium text-right">Whole-map MAE ↓</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {BERLIN_TEST_ROWS.map((row) => (
                    <tr
                      key={`${row.model}-${row.target}`}
                      className="hover:bg-white/[0.025] transition-colors"
                    >
                      <td className="p-3.5 sm:p-4 font-medium text-white whitespace-nowrap">
                        <span>{row.model}</span>
                        <span className="block text-[11px] font-mono text-zinc-500 font-normal mt-0.5">
                          {row.note}
                        </span>
                      </td>
                      <td className="p-3.5 sm:p-4 text-zinc-300">{row.target}</td>
                      <td
                        className={`p-3.5 sm:p-4 font-mono text-xs sm:text-[13px] text-right tabular-nums ${
                          row.bestMae ? 'text-emerald-300 font-semibold' : 'text-zinc-200'
                        }`}
                      >
                        {row.roadMae}
                      </td>
                      <td
                        className={`p-3.5 sm:p-4 font-mono text-xs sm:text-[13px] text-right tabular-nums ${
                          'roadRmseMissing' in row
                            ? 'text-zinc-500 italic'
                            : row.bestRmse
                            ? 'text-emerald-300 font-semibold'
                            : 'text-zinc-300'
                        }`}
                      >
                        {row.roadRmse}
                      </td>
                      <td
                        className={`p-3.5 sm:p-4 font-mono text-xs sm:text-[13px] text-right tabular-nums ${
                          'roadR2Missing' in row
                            ? 'text-zinc-500 italic'
                            : row.bestR2
                            ? 'text-emerald-300 font-semibold'
                            : 'text-zinc-300'
                        }`}
                      >
                        {row.roadR2}
                      </td>
                      <td
                        className={`p-3.5 sm:p-4 font-mono text-xs sm:text-[13px] text-right tabular-nums ${
                          'wholeMapMissing' in row
                            ? 'text-zinc-500 italic'
                            : row.bestWhole
                            ? 'text-emerald-300 font-semibold'
                            : 'text-zinc-300'
                        }`}
                      >
                        {row.wholeMapMae}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-lg bg-white/[0.025] border border-white/[0.07] px-4 py-3 text-xs text-zinc-400 leading-relaxed flex items-start gap-2.5">
              <Info className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-zinc-200">Table note:</strong> ConvLSTM’s Road RMSE, Road R², and Whole-map MAE were not computed in the reported comparison. For Volume, U-Net + Diffusion (mean of 3) nudged slightly better on Road RMSE (<span className="font-mono text-zinc-200">0.0674</span> vs. <span className="font-mono text-zinc-200">0.0691</span>) and Road R² (<span className="font-mono text-zinc-200">0.1959</span> vs. <span className="font-mono text-zinc-200">0.1538</span>), but worsened Road MAE (<span className="font-mono text-zinc-200">0.0302</span> vs. <span className="font-mono text-zinc-200">0.0261</span>) and increased Whole-map MAE (<span className="font-mono text-zinc-200">0.0092</span> vs. <span className="font-mono text-zinc-200">0.0011</span>), showing background leakage.
              </p>
            </div>
          </div>

          {/* Diffusion Sample Aggregation Table */}
          <div className="rounded-xl bg-[#111114] border border-white/[0.09] p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                Diffusion Sample Aggregation (Berlin Test Set)
              </h3>
              <p className="text-xs sm:text-[13px] text-zinc-400">
                Averaging 3 DDIM samples improved sharply over a single stochastic sample, yet still did not beat the deterministic U-Net baseline.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] text-left text-sm">
                <thead className="border-b border-white/[0.08] text-zinc-400 font-mono text-xs">
                  <tr>
                    <th className="py-2.5 pr-4 font-medium">Output</th>
                    <th className="py-2.5 px-4 font-medium text-right">Volume MAE</th>
                    <th className="py-2.5 px-4 font-medium text-right">Speed MAE</th>
                    <th className="py-2.5 px-4 font-medium text-right">Avg MAE</th>
                    <th className="py-2.5 pl-4 font-medium">Observation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {DIFFUSION_SAMPLES.map((s) => (
                    <tr
                      key={s.label}
                      className={'isRef' in s ? 'bg-blue-500/[0.07]' : ''}
                    >
                      <td className="py-3 pr-4 font-medium text-white whitespace-nowrap">
                        {s.label}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs sm:text-[13px] text-right tabular-nums text-zinc-200">
                        {s.vol.toFixed(4)}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs sm:text-[13px] text-right tabular-nums text-zinc-200">
                        {s.spd.toFixed(4)}
                      </td>
                      <td
                        className={`py-3 px-4 font-mono text-xs sm:text-[13px] text-right tabular-nums font-semibold ${
                          'isRef' in s ? 'text-blue-300' : 'text-zinc-200'
                        }`}
                      >
                        {s.avg}
                      </td>
                      <td className="py-3 pl-4 text-xs text-zinc-400 whitespace-nowrap">
                        {s.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* F. FAILURE ANALYSIS & MODEL LIMITATIONS */}
        <section id="tf-failure" className="scroll-mt-36 space-y-6 border-t border-white/[0.07] pt-10">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-xs text-amber-400 uppercase tracking-wider block">
              05 · Failure Analysis &amp; Critical Evaluation
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Why Residual Diffusion Did Not Beat U-Net
            </h2>
            <p className="text-[15px] text-zinc-300 leading-relaxed">
              An interesting generative architecture is not automatically a better forecaster. Rather than hiding a negative result, diagnosing it clarifies what the residual signal actually contained.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.05] p-5 sm:p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                  Root Cause: Weak Learnable Structure in U-Net’s Residuals
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed max-w-[74ch]">
                  Because the U-Net baseline was already performing comparatively well—especially on speed (Road R² = <span className="font-mono text-white">0.6743</span>)—the remaining residual errors contained relatively little predictable structure for the diffusion model to latch onto.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {[
                'Injected sampling noise outweighed useful residual corrections during DDIM reverse sampling.',
                'Speed suffered a larger relative decline (+0.0312 MAE, +35.7%) than volume (+0.0041 MAE, +15.7%).',
                'Volume appeared more stable on MAE, yet that did not mean diffusion modelled sparse volume well—whole-map MAE jumped from 0.0011 to 0.0092.',
                'Training loss stayed noisy and did not converge sufficiently within the available compute/training budget.',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-lg bg-black/30 border border-white/[0.08] px-4 py-3 text-[13px] text-zinc-200 leading-relaxed"
                >
                  {item}
                </div>
              ))}
            </div>

            <p className="text-xs font-mono text-amber-200/90 pt-1">
              Important caveat: Diffusion sample spread is reported strictly as exploratory sample diversity / spatial variance — it was not validated as calibrated real-world uncertainty.
            </p>
          </div>

          {/* Model-by-Model Limitations */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {[
              {
                name: 'U-Net',
                tag: 'Deterministic Baseline',
                points: [
                  'Strongest overall combined Road MAE (0.0568) and best Speed performance (0.0874).',
                  'No native mechanism to represent alternative futures or predictive uncertainty.',
                ],
              },
              {
                name: 'ConvLSTM',
                tag: 'Collaborator · Temporal Memory',
                points: [
                  'Lowest reported Volume Road MAE (0.0234), though Speed MAE lagged U-Net (0.1065).',
                  'RMSE, R², and whole-map MAE were not computed in the reported comparison.',
                  'Full-scale validation and broader stability/sharpness analysis remain unresolved.',
                ],
              },
              {
                name: 'U-Net + Diffusion',
                tag: 'Residual Refiner',
                points: [
                  'Failed to improve deterministic baseline MAE on either target (0.0744 vs. 0.0568 avg).',
                  'Weak residual learning signal and noisy, under-converged training loss.',
                  'Sample diversity was not established as calibrated uncertainty.',
                ],
              },
            ].map((item, idx) => (
              <div
                key={item.name}
                className="bento-wire-card p-5 space-y-3"
              >
                <BentoWireframeArt variant={idx === 1 ? 'grid-mesh' : 'corner-arc'} className="opacity-70" />
                <div className="relative z-10">
                  <h3 className="font-display text-base font-semibold text-white">{item.name}</h3>
                  <span className="font-mono text-[11px] text-zinc-500">{item.tag}</span>
                </div>
                <ul className="relative z-10 space-y-2 text-[13px] text-zinc-300 leading-relaxed">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1 h-1 rounded-full bg-zinc-400 shrink-0"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* G. CROSS-CITY GENERALIZATION: BERLIN → ISTANBUL */}
        <section id="tf-generalization" className="scroll-mt-36 space-y-4 border-t border-white/[0.07] pt-10">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider block">
              06 · Cross-City Generalization
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Berlin → Istanbul Transfer (Preliminary)
            </h2>
          </div>

          <div className="bento-wire-card p-5 sm:p-6 space-y-3 max-w-4xl">
            <BentoWireframeArt variant="stacked-sheets" className="opacity-55" />
            <p className="relative z-10 text-[14.5px] sm:text-[15px] text-zinc-300 leading-relaxed">
              A model fitted to one city’s road topology and commuting rhythms does not automatically transfer to another city with different street geometry and traffic patterns. The project therefore explored <strong className="text-white">preliminary zero-shot transfer</strong> from Berlin to Istanbul.
            </p>
            <p className="relative z-10 text-sm text-zinc-400 leading-relaxed">
              <strong className="text-zinc-200">Evaluation scope caveat:</strong> The Istanbul experiment was preliminary and did <strong className="text-zinc-200">not</strong> produce a completed, comprehensive multi-window benchmark across all three models. Cross-city generalization is therefore treated as an open question rather than a proven result, and no comparative table is claimed here.
            </p>
          </div>
        </section>

        {/* H. COLLABORATION & INDIVIDUAL CONTRIBUTIONS */}
        <section id="tf-contributions" className="scroll-mt-36 space-y-5 border-t border-white/[0.07] pt-10">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-xs text-blue-400 uppercase tracking-wider block">
              07 · Collaboration &amp; Attribution
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
              <Users className="w-6 h-6 text-zinc-300 shrink-0" aria-hidden="true" />
              <span>Individual vs. Collaborator Contributions</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bento-wire-card p-5 sm:p-6 space-y-3 !border-blue-500/30">
              <BentoWireframeArt variant="grid-mesh" className="opacity-65" />
              <div className="relative z-10">
                <span className="font-mono text-[11px] uppercase tracking-wider text-blue-300 block">
                  My Contributions
                </span>
                <h3 className="font-display text-lg font-bold text-white mt-0.5">
                  Ananda Jana
                </h3>
              </div>
              <ul className="relative z-10 space-y-2 text-[13.5px] text-zinc-300 leading-relaxed">
                <li>· Designed the experimental setup and preprocessing pipeline.</li>
                <li>· Implemented historical windowing, normalization, and road masking.</li>
                <li>· Built the U-Net architecture.</li>
                <li>· Built the Conditional Residual Diffusion architecture.</li>
                <li>· Trained, evaluated, and fine-tuned both models.</li>
                <li>· Ran inference and performed detailed performance comparisons.</li>
                <li>· Contributed to presentation refinement and the final report.</li>
              </ul>
            </div>

            <div className="bento-wire-card p-5 sm:p-6 space-y-3 !border-emerald-500/25">
              <BentoWireframeArt variant="corner-arc" className="opacity-65" />
              <div className="relative z-10">
                <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300 block">
                  Collaborator Contributions
                </span>
                <h3 className="font-display text-lg font-bold text-white mt-0.5">
                  Hansika Mittal
                </h3>
              </div>
              <ul className="relative z-10 space-y-2 text-[13.5px] text-zinc-300 leading-relaxed">
                <li>· Proposed the core problem statement.</li>
                <li>· Designed the ConvLSTM architecture.</li>
                <li>· Trained the ConvLSTM end-to-end.</li>
                <li>· Structured the presentation.</li>
                <li>· Wrote the full report.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* I. LESSONS & FUTURE DIRECTIONS */}
        <section id="tf-lessons" className="scroll-mt-36 space-y-6 border-t border-white/[0.07] pt-10">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-xs text-blue-400 uppercase tracking-wider block">
              08 · Synthesis
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Lessons Learned &amp; Future Directions
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bento-wire-card p-5 sm:p-6 space-y-3">
              <BentoWireframeArt variant="corner-arc" className="opacity-65" />
              <h3 className="relative z-10 font-display text-base font-semibold text-white">
                Key Lessons from the Evidence
              </h3>
              <ul className="relative z-10 space-y-2.5 text-[13.5px] text-zinc-300 leading-relaxed">
                <li>· A more sophisticated architecture does not automatically improve forecasting.</li>
                <li>· Residual diffusion only succeeds when the residual error retains learnable structure.</li>
                <li>· Volume and speed behave differently and should not be treated as equally predictable targets.</li>
                <li>· With 91–94% empty background pixels, road-masked vs. whole-map evaluation changes conclusions.</li>
                <li>· Generative sample diversity is not automatically calibrated uncertainty.</li>
                <li>· Preliminary cross-city runs require full multi-window benchmarks before claiming transfer.</li>
              </ul>
            </div>

            <div className="bento-wire-card p-5 sm:p-6 space-y-3">
              <BentoWireframeArt variant="stacked-sheets" className="opacity-55" />
              <h3 className="relative z-10 font-display text-base font-semibold text-white">
                Future Research Directions
              </h3>
              <ul className="relative z-10 space-y-2.5 text-[13.5px] text-zinc-300 leading-relaxed">
                <li>· Specialized modelling for sparse, count-like volume targets.</li>
                <li>· Training diffusion directly on future traffic maps instead of residual corrections.</li>
                <li>· Combining recurrent temporal encoders (like ConvLSTM) with generative diffusion.</li>
                <li>· Incorporating external context: time-of-day, weather, and disruption/event signals.</li>
                <li>· Domain adaptation strategies for transferring between cities with distinct topologies.</li>
                <li>· Explicitly testing whether predictive variance correlates with actual forecasting errors.</li>
              </ul>
            </div>
          </div>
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
