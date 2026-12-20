import { useState } from 'react';
import {
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  ChevronUp,
  Code2,
  Database,
  Network,
  ScanEye,
  Terminal,
} from 'lucide-react';
import { CAPABILITY_GROUPS, MAJOR_SKILLS, MajorSkill } from '../data/portfolioData';
import { getCategoryIconBox, THEME_CLASSES } from '../theme/cardTheme';
import { Reveal } from './Reveal';

interface CapabilitiesSectionProps {
  onSelectSkill: (skill: MajorSkill) => void;
}

interface TechnicalDetailsToggleProps {
  id: string;
  isOpen: boolean;
  onToggle: () => void;
  items: string[];
}

function TechnicalDetailsToggle({
  id,
  isOpen,
  onToggle,
  items,
}: TechnicalDetailsToggleProps) {
  const panelId = `skill-details-${id}`;

  return (
    <div className="relative z-10 mt-auto pt-1">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="group/toggle inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-200 transition-colors duration-150 cursor-pointer py-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
      >
        <span>Technical details</span>
        <ChevronDown
          aria-hidden="true"
          className={`w-3.5 h-3.5 transition-transform duration-200 ease-out ${
            isOpen ? 'rotate-180 text-zinc-300' : 'text-zinc-500 group-hover/toggle:text-zinc-300'
          }`}
        />
      </button>

      <div
        id={panelId}
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          {items.length === 1 ? (
            <p className="pt-2 text-xs text-zinc-500 leading-relaxed">
              {items[0]}
            </p>
          ) : (
            <ul className="pt-2 space-y-1.5 text-xs text-zinc-500 leading-relaxed">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] w-1 h-1 rounded-full bg-zinc-600 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export function CapabilitiesSection({ onSelectSkill }: CapabilitiesSectionProps) {
  const [skillsDrawerOpen, setSkillsDrawerOpen] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toolsGroup = CAPABILITY_GROUPS[3];

  const mlChips = [
    'Deep Learning',
    'Diffusion Models',
    'Generative AI',
    'CNNs',
    'Sequence Models',
    'Uncertainty Quantification',
  ];
  const mlDetails = [
    'Conditional Residual Diffusion (DDIM Sampler)',
    'Cosine Noise Schedules & v-Prediction Loss',
    'Spatial Residual Uncertainty Quantification',
    'Convolutional (U-Net) & Recurrent (ConvLSTM) Models',
  ];

  const cvChips = [
    'Image Processing',
    'Segmentation',
    'Feature Extraction',
    'Geospatial Imagery',
    'OpenCV',
  ];
  const cvDetails = [
    'Automated Overlapping Tiling (256×256, 50% Overlap)',
    'Otsu Adaptive Thresholding & Shadow Binarization',
    'Morphological Noise Filtering (Opening / Closing)',
    'PDS3/PDS4 XML Header Parsing & Geospatial Offsets',
  ];

  const graphChips = [
    'HyperGNNs',
    'HGNN',
    'HyperGCN',
    'HyperGT',
    'AllSet',
    'UniGNN',
    'Spectral Bipartition',
    'Optimization',
  ];
  const graphDetails = [
    'Probability, statistics, multivariable calculus, Fourier analysis, and linear algebra.',
  ];

  const dataChips = [
    'NumPy',
    'SciPy',
    'Pandas',
    'GDAL',
    'HDF5',
    'SQL',
    'Data Pipelines',
  ];
  const dataDetails = [
    'Raw lunar PDS3/PDS4 imagery parsed via GDAL and OpenCV to structured HDF5 tensors',
    'NumPy/SciPy numerical workflows',
    'Pandas feature engineering',
    'MySQL queries',
  ];

  const toolsChips = [
    'Python',
    'C',
    'C++',
    'R',
    'PyTorch',
    'TensorFlow',
    'Git',
    'Jupyter',
    'Linux',
  ];
  const toolsDetails = [
    'Colab Crash Recovery',
    'Reproducible research workflows',
  ];

  const chipClass =
    'inline-flex items-center px-2.5 py-1.5 rounded-md text-xs font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08]';

  return (
    <section
      id="capabilities"
      className="py-16 sm:py-24 bg-[#09090B] border-b border-white/[0.06]"
    >
      <div className={THEME_CLASSES.container}>
        {/* Section Heading */}
        <Reveal variant="editorial">
          <div className="mb-10 sm:mb-12 max-w-2xl space-y-2.5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
              Technical Arsenal
            </h2>
            <p className="text-[15px] sm:text-base text-zinc-400 leading-relaxed">
              The models, preprocessing stacks, and mathematical foundations behind my research work.
            </p>
          </div>
        </Reveal>

        {/* Bento Grid (Top-aligned so expanded cards expand independently) */}
        <Reveal delay={70} variant="scale">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-start">
            {/* Card 1: Machine Learning & GenAI */}
            <div className="group relative overflow-hidden obsidian-card obsidian-card-interactive p-6 flex flex-col gap-4">
              <BrainCircuit
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-4 top-6 w-28 h-28 text-white/[0.03] transition-transform duration-300 group-hover:scale-105"
                strokeWidth={1.25}
              />
              <div className="relative z-10 flex items-center gap-3.5">
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border shrink-0 ${getCategoryIconBox('indigo')}`}
                >
                  <BrainCircuit className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white tracking-tight">
                  Machine Learning &amp; GenAI
                </h3>
              </div>
              <p className="relative z-10 text-sm text-zinc-300 leading-relaxed font-normal">
                I build and evaluate deep learning and generative models that turn complex data into reliable predictions.
              </p>
              <div className="relative z-10 flex flex-wrap gap-2">
                {mlChips.map((chip) => (
                  <span key={chip} className={chipClass}>
                    {chip}
                  </span>
                ))}
              </div>
              <TechnicalDetailsToggle
                id="ml-genai"
                isOpen={Boolean(expandedCards['ml-genai'])}
                onToggle={() => toggleCard('ml-genai')}
                items={mlDetails}
              />
            </div>

            {/* Card 2: Computer Vision */}
            <div className="group relative overflow-hidden obsidian-card obsidian-card-interactive p-6 flex flex-col gap-4">
              <ScanEye
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-4 top-6 w-28 h-28 text-white/[0.03] transition-transform duration-300 group-hover:scale-105"
                strokeWidth={1.25}
              />
              <div className="relative z-10 flex items-center gap-3.5">
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border shrink-0 ${getCategoryIconBox('amber')}`}
                >
                  <ScanEye className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white tracking-tight">
                  Computer Vision
                </h3>
              </div>
              <p className="relative z-10 text-sm text-zinc-300 leading-relaxed font-normal">
                I turn raw images into clean, analysis-ready data for detection and segmentation tasks.
              </p>
              <div className="relative z-10 flex flex-wrap gap-2">
                {cvChips.map((chip) => (
                  <span key={chip} className={chipClass}>
                    {chip}
                  </span>
                ))}
              </div>
              <TechnicalDetailsToggle
                id="cv"
                isOpen={Boolean(expandedCards['cv'])}
                onToggle={() => toggleCard('cv')}
                items={cvDetails}
              />
            </div>

            {/* Card 3: Graph Learning & Math */}
            <div className="group relative overflow-hidden obsidian-card obsidian-card-interactive p-6 md:col-span-2 lg:col-span-1 flex flex-col gap-4">
              <Network
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-4 top-6 w-28 h-28 text-white/[0.03] transition-transform duration-300 group-hover:scale-105"
                strokeWidth={1.25}
              />
              <div className="relative z-10 flex items-center gap-3.5">
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border shrink-0 ${getCategoryIconBox('slate')}`}
                >
                  <Network className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white tracking-tight">
                  Graph Learning &amp; Math
                </h3>
              </div>
              <p className="relative z-10 text-sm text-zinc-300 leading-relaxed font-normal">
                I apply graph neural networks and strong math foundations to model complex relationships in data.
              </p>
              <div className="relative z-10 flex flex-wrap gap-2">
                {graphChips.map((chip) => (
                  <span key={chip} className={chipClass}>
                    {chip}
                  </span>
                ))}
              </div>
              <TechnicalDetailsToggle
                id="graph-math"
                isOpen={Boolean(expandedCards['graph-math'])}
                onToggle={() => toggleCard('graph-math')}
                items={graphDetails}
              />
            </div>

            {/* Bottom Wide Split Bento Card: Data & Scientific Computing | Languages & Tools */}
            <div className="obsidian-card md:col-span-2 lg:col-span-3 p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-0 lg:divide-x lg:divide-white/[0.07] lg:items-start">
              {/* Left Half: Data & Scientific Computing */}
              <div className="lg:pr-8 flex flex-col gap-4">
                <div className="flex items-center gap-3.5">
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border shrink-0 ${getCategoryIconBox('emerald')}`}
                  >
                    <Database className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white tracking-tight">
                    Data &amp; Scientific Computing
                  </h3>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                  I build reproducible data pipelines that take large, messy datasets to model-ready form.
                </p>
                <div className="flex flex-wrap gap-2">
                  {dataChips.map((chip) => (
                    <span key={chip} className={chipClass}>
                      {chip}
                    </span>
                  ))}
                </div>
                <TechnicalDetailsToggle
                  id="data-computing"
                  isOpen={Boolean(expandedCards['data-computing'])}
                  onToggle={() => toggleCard('data-computing')}
                  items={dataDetails}
                />
              </div>

              {/* Right Half: Languages & Tools */}
              <div className="pt-6 border-t border-white/[0.07] lg:pt-0 lg:border-t-0 lg:pl-8 flex flex-col gap-4">
                <div className="flex items-center gap-3.5">
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border shrink-0 ${getCategoryIconBox('rose')}`}
                  >
                    <Terminal className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white tracking-tight">
                    Languages &amp; Tools
                  </h3>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                  I write clean, version-controlled research code and ship experiments quickly.
                </p>
                <div className="flex flex-wrap gap-2">
                  {toolsChips.map((chip) => (
                    <span key={chip} className={chipClass}>
                      {chip}
                    </span>
                  ))}
                </div>
                <TechnicalDetailsToggle
                  id="languages-tools"
                  isOpen={Boolean(expandedCards['languages-tools'])}
                  onToggle={() => toggleCard('languages-tools')}
                  items={toolsDetails}
                />
                <p className="text-xs text-zinc-500 leading-relaxed flex items-start gap-2">
                  <Code2 className="w-3.5 h-3.5 text-zinc-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{toolsGroup.items[toolsGroup.items.length - 1]}</span>
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Skill-to-Project Explorer (Compact on Mobile, Clean Row on Desktop) */}
        <div className="mt-8 pt-6 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="space-y-0.5">
              <span className="text-sm font-medium text-zinc-200">
                Inspect skills by connected project
              </span>
              <span className="text-xs text-zinc-500 block">
                Select any topic to view implementation evidence and repository links
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSkillsDrawerOpen((prev) => !prev)}
              aria-expanded={skillsDrawerOpen}
              className="sm:hidden inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#111114] border border-white/[0.08] text-xs font-medium text-zinc-200 cursor-pointer min-h-[44px]"
            >
              <span>{skillsDrawerOpen ? 'Hide skill topics' : `Browse ${MAJOR_SKILLS.length} verified skills`}</span>
              {skillsDrawerOpen ? (
                <ChevronUp className="w-4 h-4 text-zinc-400" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 text-zinc-400" aria-hidden="true" />
              )}
            </button>
          </div>

          <div
            className={`${
              skillsDrawerOpen ? 'flex' : 'hidden'
            } sm:flex flex-wrap items-center gap-2`}
          >
            {MAJOR_SKILLS.map((skill) => (
              <button
                key={skill.id}
                type="button"
                onClick={() => onSelectSkill(skill)}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-zinc-300 bg-[#111114] border border-white/[0.08] hover:border-white/25 hover:text-white hover:bg-[#18181D] transition-colors cursor-pointer min-h-[38px]"
              >
                <span>{skill.label}</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
