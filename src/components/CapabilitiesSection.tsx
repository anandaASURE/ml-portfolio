import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
} from 'lucide-react';
import { CAPABILITY_GROUPS, MAJOR_SKILLS, MajorSkill } from '../data/portfolioData';
import { THEME_CLASSES } from '../theme/cardTheme';
import { SkillCornerMotif, SkillVectorIcon } from './GeometricVectorIcons';
import { Reveal } from './Reveal';

interface CapabilitiesSectionProps {
  onSelectSkill: (skill: MajorSkill) => void;
}

interface AuroraSkillCard {
  id: 'ml-genai' | 'cv' | 'graph-math' | 'data-computing' | 'languages-tools';
  auroraClass: string;
  label: string;
  title: string;
  leadSentence: string;
  mutedSentence: string;
  chips: string[];
  details: string[];
  segmentIndex: number;
  footnote?: string;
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
    <div className="relative z-10 pt-1">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="group/toggle inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/[0.16] bg-white/[0.045] hover:bg-white/[0.1] hover:border-white/[0.28] text-xs font-medium text-zinc-200 hover:text-white transition-all duration-150 cursor-pointer backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
      >
        <span>Technical details</span>
        <ChevronDown
          aria-hidden="true"
          className={`w-3.5 h-3.5 transition-transform duration-200 ease-out ${
            isOpen ? 'rotate-180 text-white' : 'text-zinc-400 group-hover/toggle:text-white'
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
            <p className="pt-3 text-xs text-zinc-400 leading-relaxed">
              {items[0]}
            </p>
          ) : (
            <ul className="pt-3 space-y-1.5 text-xs text-zinc-400 leading-relaxed">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] w-1 h-1 rounded-full bg-zinc-400 shrink-0"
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

function SegmentBar({ activeIndex, total = 5 }: { activeIndex: number; total?: number }) {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 flex items-center gap-1.5 pt-2"
    >
      {Array.from({ length: total }).map((_, idx) => (
        <span
          key={idx}
          className={`h-[3px] flex-1 rounded-full transition-colors duration-200 ${
            idx === activeIndex ? 'bg-white' : 'bg-white/[0.15]'
          }`}
        />
      ))}
    </div>
  );
}

export function CapabilitiesSection({ onSelectSkill }: CapabilitiesSectionProps) {
  const [skillsDrawerOpen, setSkillsDrawerOpen] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleMobileCard = (id: string) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toolsGroup = CAPABILITY_GROUPS[3];

  const cards: AuroraSkillCard[] = [
    {
      id: 'ml-genai',
      auroraClass: 'aurora-ml',
      label: 'Generative AI',
      title: 'Machine Learning & GenAI',
      leadSentence: 'I build and evaluate deep learning and generative models',
      mutedSentence: 'that turn complex data into reliable predictions.',
      chips: [
        'Deep Learning',
        'Diffusion Models',
        'Generative AI',
        'CNNs',
        'Sequence Models',
        'Uncertainty Quantification',
      ],
      details: [
        'Conditional Residual Diffusion (DDIM Sampler)',
        'Cosine Noise Schedules & v-Prediction Loss',
        'Spatial Residual Uncertainty Quantification',
        'Convolutional (U-Net) & Recurrent (ConvLSTM) Models',
      ],
      segmentIndex: 0,
    },
    {
      id: 'cv',
      auroraClass: 'aurora-cv',
      label: 'Remote Sensing',
      title: 'Computer Vision',
      leadSentence: 'I turn raw images into clean, analysis-ready data',
      mutedSentence: 'for detection and segmentation tasks.',
      chips: [
        'Image Processing',
        'Segmentation',
        'Feature Extraction',
        'Geospatial Imagery',
        'OpenCV',
      ],
      details: [
        'Automated Overlapping Tiling (256×256, 50% Overlap)',
        'Otsu Adaptive Thresholding & Shadow Binarization',
        'Morphological Noise Filtering (Opening / Closing)',
        'PDS3/PDS4 XML Header Parsing & Geospatial Offsets',
      ],
      segmentIndex: 1,
    },
    {
      id: 'graph-math',
      auroraClass: 'aurora-graph',
      label: 'Theory & GNNs',
      title: 'Graph Learning & Math',
      leadSentence: 'I apply graph neural networks and strong math foundations',
      mutedSentence: 'to model complex relationships in data.',
      chips: [
        'HyperGNNs',
        'HGNN',
        'HyperGCN',
        'HyperGT',
        'AllSet',
        'UniGNN',
        'Spectral Bipartition',
        'Optimization',
      ],
      details: [
        'Probability, statistics, multivariable calculus, Fourier analysis, and linear algebra.',
      ],
      segmentIndex: 2,
    },
    {
      id: 'data-computing',
      auroraClass: 'aurora-data',
      label: 'Pipelines',
      title: 'Data & Scientific Computing',
      leadSentence: 'I build reproducible data pipelines',
      mutedSentence: 'that take large, messy datasets to model-ready form.',
      chips: ['NumPy', 'SciPy', 'Pandas', 'GDAL', 'HDF5', 'SQL', 'Data Pipelines'],
      details: [
        'Raw lunar PDS3/PDS4 imagery parsed via GDAL and OpenCV to structured HDF5 tensors',
        'NumPy/SciPy numerical workflows',
        'Pandas feature engineering',
        'MySQL queries',
      ],
      segmentIndex: 3,
    },
    {
      id: 'languages-tools',
      auroraClass: 'aurora-tools',
      label: 'Stack',
      title: 'Languages & Tools',
      leadSentence: 'I write clean, version-controlled research code',
      mutedSentence: 'and ship experiments quickly.',
      chips: ['Python', 'C', 'C++', 'R', 'PyTorch', 'TensorFlow', 'Git', 'Jupyter', 'Linux'],
      details: ['Colab Crash Recovery', 'Reproducible research workflows'],
      segmentIndex: 4,
      footnote: toolsGroup.items[toolsGroup.items.length - 1],
    },
  ];

  const chipClass =
    'inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-mono text-zinc-200 bg-white/[0.045] backdrop-blur-sm border border-white/[0.09]';

  const renderCard = (card: AuroraSkillCard, extraClass = '') => (
    <div
      key={card.id}
      className={`group aurora-card p-6 sm:p-7 flex flex-col gap-5 ${extraClass}`}
    >
      {/* Organic Top-Left Aurora Bloom melting smoothly into Pitch Obsidian */}
      <span aria-hidden="true" className={`aurora-mesh ${card.auroraClass}`} />

      {/* Subtle Corner Geometric Vector Motif (Preserved) */}
      <SkillCornerMotif
        variant={card.id}
        className="pointer-events-none select-none absolute -right-3 bottom-4 w-28 h-28 opacity-20 transition-transform duration-300 group-hover:scale-105 group-hover:-translate-x-1"
      />

      {/* Top Row: Preserved Custom Geometric Icon + Category Label + Frosted Count Pill */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <SkillVectorIcon
            variant={card.id}
            className="w-11 h-11 shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-mono text-xs font-medium text-zinc-200/90 tracking-wide truncate">
            {card.label}
          </span>
        </div>

        <span className="inline-flex items-center px-3 py-1 rounded-full border border-white/[0.18] bg-white/[0.04] backdrop-blur-sm text-[11px] font-mono text-zinc-200 whitespace-nowrap shrink-0">
          {card.chips.length} skills
        </span>
      </div>

      {/* Main Two-Tone Display Heading & Outcome Line (Reference Hierarchy) */}
      <div className="relative z-10 space-y-2.5">
        <h3 className="font-display text-2xl sm:text-[28px] xl:text-[31px] font-bold text-white tracking-[-0.025em] leading-[1.12]">
          {card.title}
        </h3>
        <p className="text-[14.5px] sm:text-[15px] leading-[1.58] max-w-[46ch]">
          <span className="text-zinc-100 font-medium">{card.leadSentence} </span>
          <span className="text-zinc-400">{card.mutedSentence}</span>
        </p>
      </div>

      {/* Frosted Skill Chips */}
      <div className="relative z-10 flex flex-wrap gap-2">
        {card.chips.map((chip) => (
          <span key={chip} className={chipClass}>
            {chip}
          </span>
        ))}
      </div>

      {/* Frosted Collapsible Technical Details Toggle + Optional Footnote */}
      <div className="relative z-10 mt-auto space-y-3">
        <TechnicalDetailsToggle
          id={card.id}
          isOpen={Boolean(expandedCards[card.id])}
          onToggle={() => toggleCard(card.id)}
          items={card.details}
        />

        {card.footnote && (
          <p className="text-xs text-zinc-500 leading-relaxed flex items-start gap-2">
            <Code2 className="w-3.5 h-3.5 text-zinc-500 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{card.footnote}</span>
          </p>
        )}

        {/* Signature Minimal Bottom Segment Track */}
        <SegmentBar activeIndex={card.segmentIndex} />
      </div>
    </div>
  );

  const renderMobileCard = (card: AuroraSkillCard) => {
    const isExpanded = Boolean(mobileExpanded[card.id]);
    const panelId = `mobile-arsenal-${card.id}`;

    return (
      <div
        key={card.id}
        className="relative overflow-hidden rounded-[16px] bg-[#111114] border border-white/[0.1] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.85)] transition-all duration-200"
      >
        {/* Subtle Top Aurora bloom */}
        <span aria-hidden="true" className={`aurora-mesh ${card.auroraClass} opacity-60`} />

        {/* Horizontal Rectangle Header: Headline, Description & Small Dropdown Button */}
        <button
          type="button"
          onClick={() => toggleMobileCard(card.id)}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          className="relative z-10 w-full p-4 flex items-start justify-between gap-3 text-left cursor-pointer transition-colors active:bg-white/[0.03]"
        >
          <div className="flex items-start gap-3 min-w-0">
            <SkillVectorIcon
              variant={card.id}
              className="w-9 h-9 shrink-0 mt-0.5"
            />
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10.5px] font-medium text-zinc-300">
                  {card.label}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-white/[0.12] bg-white/[0.04] text-[10px] font-mono text-zinc-400">
                  {card.chips.length} skills
                </span>
              </div>
              <h3 className="font-display text-[16px] font-bold text-white tracking-tight leading-snug">
                {card.title}
              </h3>
              <p className="text-[12.5px] text-zinc-400 leading-[1.4] line-clamp-2">
                <span className="text-zinc-200 font-medium">{card.leadSentence} </span>
                <span>{card.mutedSentence}</span>
              </p>
            </div>
          </div>

          {/* Small Dropdown Button */}
          <span
            aria-hidden="true"
            className={`w-7 h-7 rounded-full border border-white/15 bg-white/[0.06] flex items-center justify-center shrink-0 ml-1 mt-0.5 transition-transform duration-200 ${
              isExpanded ? 'rotate-180 bg-white/15 border-white/30 text-white' : 'text-zinc-400'
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>

        {/* Collapsible Dropdown: Highlighted Skills & Technical Details */}
        <div
          id={panelId}
          aria-hidden={!isExpanded}
          className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
            isExpanded ? 'grid-rows-[1fr] opacity-100 border-t border-white/[0.08]' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="p-4 pt-3.5 space-y-3.5 bg-black/35 backdrop-blur-sm">
              {/* Highlighted Skills Chips */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
                  Highlighted Skills
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {card.chips.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono text-zinc-200 bg-white/[0.05] border border-white/[0.09]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Details */}
              {card.details && card.details.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
                    Technical Specification
                  </span>
                  <ul className="space-y-1 text-[12px] text-zinc-300 leading-relaxed">
                    {card.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-[6px] w-1 h-1 rounded-full bg-blue-400 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {card.footnote && (
                <p className="text-[11.5px] text-zinc-400 leading-relaxed flex items-start gap-1.5 pt-1 border-t border-white/[0.06]">
                  <Code2 className="w-3.5 h-3.5 text-zinc-500 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{card.footnote}</span>
                </p>
              )}

              <SegmentBar activeIndex={card.segmentIndex} />
            </div>
          </div>
        </div>
      </div>
    );
  };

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

        {/* Mobile View: Collapsible Horizontal Rectangular Cards (Compact Stack) */}
        <div className="md:hidden space-y-3">
          {cards.map((card) => renderMobileCard(card))}
        </div>

        {/* Desktop View: Top-Aligned Aurora Bento Grid (Unchanged 3 + 2 layout) */}
        <Reveal delay={70} variant="scale" className="hidden md:block">
          <div className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-start">
              {renderCard(cards[0])}
              {renderCard(cards[1])}
              {renderCard(cards[2], 'md:col-span-2 lg:col-span-1')}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-start">
              {renderCard(cards[3])}
              {renderCard(cards[4])}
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
