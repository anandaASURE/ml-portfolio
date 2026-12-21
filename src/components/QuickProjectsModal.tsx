import { useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Layers,
  X,
} from 'lucide-react';
import { RESEARCH_PROJECTS, ResearchProject, publicAsset } from '../data/portfolioData';
import { CaseStudyCard } from './CaseStudyCard';

interface QuickProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: ResearchProject) => void;
  onJumpToSection: (sectionId: string) => void;
}

const INSTITUTE_LOGOS = {
  iiserTvm: publicAsset('assets/aistudio/image_277155e3.png'),
  iitDhanbad: publicAsset('assets/aistudio/image_789647e1.png'),
};

interface MobileBannerConfig {
  variant: 'photo-coral' | 'squircle-lime' | 'squircle-blue';
  title: string;
  subtitle: string;
  pill?: string;
  cardClass: string;
  titleClass: string;
  subClass: string;
  pillClass: string;
  logoSrc: string;
  logoAlt: string;
  logoScale?: string;
}

const MOBILE_BANNER_CONFIG: Record<string, MobileBannerConfig> = {
  'traffic-forecasting': {
    variant: 'photo-coral',
    title: 'Traffic4Cast Forecasting',
    subtitle: 'U-Net, ConvLSTM & DDIM diffusion on Berlin traffic.',
    pill: '322 test windows',
    cardClass: 'qp-card-coral',
    titleClass: 'text-white',
    subClass: 'text-white/90',
    pillClass: 'qp-pill-light text-white',
    logoSrc: INSTITUTE_LOGOS.iiserTvm,
    logoAlt: 'IISER Thiruvananthapuram logo',
    logoScale: 'scale-[1.7]',
  },
  'moonknight-cv': {
    variant: 'squircle-lime',
    title: 'MoonKnightCV Pipeline',
    subtitle: 'Automated lunar PDS tiling, shadow masks & HDF5 prep for ISRO-funded research.',
    pill: 'ISRO-Funded',
    cardClass: 'qp-card-lime',
    titleClass: 'text-[#0c1406]',
    subClass: 'text-[#0c1406]/82',
    pillClass: 'qp-pill-dark text-[#0c1406]',
    logoSrc: INSTITUTE_LOGOS.iiserTvm,
    logoAlt: 'IISER Thiruvananthapuram logo',
    logoScale: 'scale-[1.7]',
  },
  'hypergraph-survey': {
    variant: 'squircle-blue',
    title: 'HyperGNN Survey · 8 Models',
    subtitle: 'From spectral convolution to HyperGT · Report & Certificate PDFs.',
    pill: 'IIT (ISM) Dhanbad',
    cardClass: 'qp-card-blue',
    titleClass: 'text-white',
    subClass: 'text-white/88',
    pillClass: 'qp-pill-light text-white',
    logoSrc: INSTITUTE_LOGOS.iitDhanbad,
    logoAlt: 'IIT (ISM) Dhanbad logo',
  },
};

export function QuickProjectsModal({
  isOpen,
  onClose,
  onSelectProject,
  onJumpToSection,
}: QuickProjectsModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-projects-modal-title"
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6 bg-black/82 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1200px] max-h-[92vh] md:max-h-[90vh] overflow-y-auto bg-[#141416] md:bg-[#111114] border-t md:border border-white/10 rounded-t-[28px] md:rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.82)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-[#141416]/92 md:bg-[#111114]/95 backdrop-blur-md px-4 sm:px-6 md:px-8 py-3.5 md:py-5 flex items-start justify-between gap-4 border-b border-white/[0.07]">
          <div className="space-y-0.5 md:space-y-1">
            <div className="flex items-center gap-2 font-mono text-[11px] md:text-xs text-zinc-400">
              <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Quick Overview · {RESEARCH_PROJECTS.length} Projects</span>
            </div>
            <h2
              id="quick-projects-modal-title"
              className="font-display text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-white"
            >
              Research &amp; Engineering at a Glance
            </h2>
            <p className="hidden md:block text-sm text-zinc-400">
              Select any card to jump directly to that project and inspect its full technical specification.
            </p>
            <p className="md:hidden text-[12px] text-zinc-400">
              Tap any project card to open its full case study.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick project overview"
            className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/15 bg-white/[0.05] text-zinc-300 hover:bg-white hover:text-[#09090B] hover:border-white shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile-Only Morphism Horizontal Banner Cards (Exact Reference Execution) */}
        <div className="md:hidden px-4 pt-4 pb-7 space-y-3.5 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03),transparent_60%)]">
          {RESEARCH_PROJECTS.map((project) => {
            const cfg = MOBILE_BANNER_CONFIG[project.id];
            if (!cfg) return null;

            if (cfg.variant === 'photo-coral') {
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`relative flex items-stretch w-full overflow-hidden rounded-[22px] text-left cursor-pointer transition-transform duration-150 active:scale-[0.985] ${cfg.cardClass}`}
                >
                  {/* Full-Bleed Left Thumbnail + Institute Logo Floating Badge */}
                  <div className="relative w-[112px] min-h-[120px] shrink-0 overflow-hidden bg-[#0a0a0d]">
                    {project.thumbnailUrl && (
                      <img
                        src={project.thumbnailUrl}
                        alt={project.thumbnailAlt || `${cfg.title} thumbnail`}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 right-0 w-px bg-white/25"
                    />
                    <span className="qp-badge-tile absolute top-2.5 left-2.5 w-8 h-8 rounded-[10px] bg-white p-0.5 flex items-center justify-center overflow-hidden">
                      <img
                        src={cfg.logoSrc}
                        alt={cfg.logoAlt}
                        className={`w-full h-full object-contain ${cfg.logoScale || ''}`}
                      />
                    </span>
                  </div>

                  {/* Glossy Coral Right Content */}
                  <div className="flex-1 min-w-0 px-3.5 py-3.5 flex flex-col justify-between gap-2.5">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-start justify-between gap-1.5">
                        <h3 className={`font-display text-[15.5px] font-bold leading-tight tracking-[-0.015em] ${cfg.titleClass}`}>
                          {cfg.title}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 shrink-0 text-white/85 mt-0.5" aria-hidden="true" />
                      </div>
                      <p className={`text-[12px] leading-[1.38] line-clamp-2 ${cfg.subClass}`}>
                        {cfg.subtitle}
                      </p>
                    </div>
                    {cfg.pill && (
                      <span className={`inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full text-[11px] font-semibold leading-none ${cfg.pillClass}`}>
                        <Clock className="w-3 h-3 opacity-90" aria-hidden="true" />
                        <span>{cfg.pill}</span>
                      </span>
                    )}
                  </div>
                </button>
              );
            }

            if (cfg.variant === 'squircle-lime') {
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`relative flex items-start gap-3.5 w-full overflow-hidden rounded-[22px] px-4 py-4 text-left cursor-pointer transition-transform duration-150 active:scale-[0.985] ${cfg.cardClass}`}
                >
                  {/* Institute Logo inside Crisp Framed Dark-Rim Squircle (Matches Reference Card 2) */}
                  <span className="qp-badge-tile-dark w-11 h-11 rounded-[12px] bg-[#0b1207] p-[3px] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="w-full h-full rounded-[9px] bg-white p-0.5 flex items-center justify-center overflow-hidden">
                      <img
                        src={cfg.logoSrc}
                        alt={cfg.logoAlt}
                        className={`w-full h-full object-contain ${cfg.logoScale || ''}`}
                      />
                    </span>
                  </span>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`font-display text-[15.5px] font-bold leading-tight tracking-[-0.015em] ${cfg.titleClass}`}>
                        {cfg.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-[#0c1406]/75 mt-0.5" aria-hidden="true" />
                    </div>
                    <p className={`text-[12px] leading-[1.4] line-clamp-2 ${cfg.subClass}`}>
                      {cfg.subtitle}
                    </p>
                    {cfg.pill && (
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold leading-none ${cfg.pillClass}`}>
                        <span>{cfg.pill}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </button>
              );
            }

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className={`relative flex items-center gap-3.5 w-full overflow-hidden rounded-[22px] px-4 py-3.5 text-left cursor-pointer transition-transform duration-150 active:scale-[0.985] ${cfg.cardClass}`}
              >
                {/* White Squircle Institute Logo Thumbnail (Matches Reference Card 3) */}
                <span className="qp-badge-tile w-11 h-11 rounded-[12px] bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={cfg.logoSrc}
                    alt={cfg.logoAlt}
                    className="w-full h-full object-contain"
                  />
                </span>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`font-display text-[15.5px] font-bold leading-tight tracking-[-0.015em] ${cfg.titleClass}`}>
                      {cfg.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-white/85 mt-0.5" aria-hidden="true" />
                  </div>
                  <p className={`text-[11.5px] leading-[1.35] line-clamp-2 ${cfg.subClass}`}>
                    {cfg.subtitle}
                  </p>
                  {cfg.pill && (
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-semibold leading-none ${cfg.pillClass}`}>
                      <span>{cfg.pill}</span>
                    </span>
                  )}
                </div>
              </button>
            );
          })}

          {/* Satin Graphite 4th Banner (Matches Reference Card 4 Morphism & Pill Style) */}
          <div className="qp-card-graphite relative flex items-start gap-3.5 w-full overflow-hidden rounded-[22px] px-4 py-4">
            <span className="qp-pill-graphite w-10 h-10 rounded-[12px] text-white flex items-center justify-center shrink-0 mt-0.5">
              <Layers className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div className="flex-1 min-w-0 space-y-2.5">
              <span className="font-display text-[15px] font-bold text-white block leading-tight tracking-[-0.01em]">
                More portfolio sections
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onJumpToSection('experience')}
                  className="qp-pill-graphite inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-[11.5px] font-semibold cursor-pointer active:scale-95 transition-transform"
                >
                  <span>Experience</span>
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToSection('capabilities')}
                  className="qp-pill-graphite inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-[11.5px] font-semibold cursor-pointer active:scale-95 transition-transform"
                >
                  <span>Technical Arsenal</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop/Tablet Grid (Unchanged) */}
        <div className="hidden md:block p-8 space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
            {RESEARCH_PROJECTS.map((project) => (
              <CaseStudyCard
                key={project.id}
                project={project}
                onOpen={(selected) => onSelectProject(selected)}
              />
            ))}
          </div>

          {/* Quick Jump Shortcuts */}
          <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-zinc-500">
              Jump straight to research experience or technical skills:
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onJumpToSection('experience')}
                className="btn-outline-pill inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium min-h-[40px] cursor-pointer"
              >
                <span>Experience</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToSection('capabilities')}
                className="btn-primary-pill inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold min-h-[40px] cursor-pointer"
              >
                <span>Technical Arsenal</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
