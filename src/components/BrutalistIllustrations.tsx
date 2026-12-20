import { useId } from 'react';

interface BrutalistIllustrationProps {
  projectId: string;
  className?: string;
}

export function BrutalistProjectIllustration({
  projectId,
  className = 'w-full h-auto block',
}: BrutalistIllustrationProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  switch (projectId) {
    case 'traffic-forecasting':
      return (
        <svg
          viewBox="0 0 460 190"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Neo-brutalist spatiotemporal forecasting architecture showing U-Net multiscale feature grid, frozen residual branch, and DDIM diffusion uncertainty dispersion"
          className={className}
        >
          <rect width="460" height="190" fill="#F3EFE6" />

          {/* LEFT: 495x436 Traffic Grid Tensor Representation */}
          <g transform="translate(32, 22)">
            <rect width="130" height="146" rx="4" fill="#0F294A" />
            {/* Grid Coordinates with Road-Masked Corridor Cells */}
            <g transform="translate(15, 18)">
              {/* Multiscale Traffic Speed/Volume Heat Cells */}
              <rect x="0" y="0" width="22" height="22" fill="#FFE600" />
              <rect x="25" y="0" width="22" height="22" fill="#2563EB" opacity="0.8" />
              <rect x="50" y="0" width="22" height="22" fill="#F05228" />
              <rect x="75" y="0" width="22" height="22" fill="#FFE600" opacity="0.4" />

              <rect x="0" y="25" width="22" height="22" fill="#2563EB" opacity="0.9" />
              <rect x="25" y="25" width="22" height="22" fill="#F05228" />
              <rect x="50" y="25" width="22" height="22" fill="#FFE600" />
              <rect x="75" y="25" width="22" height="22" fill="#2563EB" opacity="0.7" />

              <rect x="0" y="50" width="22" height="22" fill="#F05228" />
              <rect x="25" y="50" width="22" height="22" fill="#FFE600" />
              <rect x="50" y="50" width="22" height="22" fill="#2563EB" opacity="0.85" />
              <rect x="75" y="50" width="22" height="22" fill="#F05228" />

              <rect x="0" y="75" width="22" height="22" fill="#FFE600" opacity="0.5" />
              <rect x="25" y="75" width="22" height="22" fill="#2563EB" opacity="0.75" />
              <rect x="50" y="75" width="22" height="22" fill="#F05228" />
              <rect x="75" y="75" width="22" height="22" fill="#FFE600" />
            </g>
            <text x="65" y="136" textAnchor="middle" fill="#FAF9F6" fontSize="9" fontFamily="monospace" fontWeight="bold">
              495×436 ROAD MASK
            </text>
          </g>

          {/* CENTER: Frozen U-Net + DDIM Diffusion Residual Refiner Diagram */}
          <g transform="translate(182, 34)">
            {/* Frozen U-Net Base Card */}
            <rect x="0" y="0" width="112" height="54" rx="4" fill="#FFFFFF" stroke="#0B0B0C" strokeWidth="2" />
            <rect x="6" y="6" width="100" height="16" fill="#FFE600" stroke="#0B0B0C" strokeWidth="1.2" />
            <text x="56" y="18" textAnchor="middle" fill="#0B0B0C" fontSize="9" fontFamily="monospace" fontWeight="bold">
              FROZEN U-NET BASE
            </text>
            <text x="56" y="38" textAnchor="middle" fill="#52525B" fontSize="9" fontFamily="sans-serif" fontWeight="bold">
              Deterministic Prior
            </text>

            {/* Residual Branch Arrow */}
            <path d="M 56 54 L 56 76" stroke="#0B0B0C" strokeWidth="2.4" strokeDasharray="3 2" />
            <polygon points="53,75 56,81 59,75" fill="#0B0B0C" />

            {/* DDIM Residual Denoiser Card */}
            <rect x="0" y="82" width="112" height="54" rx="4" fill="#F05228" stroke="#0B0B0C" strokeWidth="2" />
            <rect x="6" y="88" width="100" height="16" fill="#FFFFFF" stroke="#0B0B0C" strokeWidth="1.2" />
            <text x="56" y="100" textAnchor="middle" fill="#0B0B0C" fontSize="9" fontFamily="monospace" fontWeight="bold">
              DDIM REFINER (v-pred)
            </text>
            <text x="56" y="121" textAnchor="middle" fill="#FAF9F6" fontSize="9" fontFamily="sans-serif" fontWeight="bold">
              Spatial Residual Denoiser
            </text>
          </g>

          {/* RIGHT: Multi-Sample Uncertainty Dispersion Cloud + Zero-Shot City Transfer Arrow */}
          <g transform="translate(318, 22)">
            {/* Multi-Candidate Uncertainty Fan */}
            <g transform="translate(18, 14)">
              {/* Sample 1 */}
              <rect x="0" y="0" width="76" height="34" rx="3" fill="#FFFFFF" stroke="#0B0B0C" strokeWidth="1.5" transform="rotate(-6)" />
              <text x="38" y="21" textAnchor="middle" fill="#0F294A" fontSize="8" fontFamily="monospace" fontWeight="bold" transform="rotate(-6)">
                Candidate Δ₁
              </text>
              {/* Sample 2 */}
              <rect x="14" y="24" width="76" height="34" rx="3" fill="#FFE600" stroke="#0B0B0C" strokeWidth="1.5" transform="rotate(3)" />
              <text x="52" y="45" textAnchor="middle" fill="#0B0B0C" fontSize="8" fontFamily="monospace" fontWeight="bold" transform="rotate(3)">
                Candidate Δ₂
              </text>
              {/* Sample 3 / Uncertainty Variance */}
              <rect x="8" y="52" width="76" height="34" rx="3" fill="#2563EB" stroke="#0B0B0C" strokeWidth="1.5" transform="rotate(-2)" />
              <text x="46" y="73" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="bold" transform="rotate(-2)">
                Var(Δ) Uncertainty
              </text>
            </g>

            {/* Zero-Shot Cross-City Transfer Badge */}
            <g transform="translate(8, 108)">
              <rect width="108" height="34" rx="3" fill="#FAF9F6" stroke="#0B0B0C" strokeWidth="1.8" />
              <text x="54" y="16" textAnchor="middle" fill="#0B0B0C" fontSize="8" fontFamily="monospace" fontWeight="bold">
                BERLIN → ISTANBUL
              </text>
              <text x="54" y="28" textAnchor="middle" fill="#0F294A" fontSize="7.5" fontFamily="sans-serif" fontWeight="bold">
                Zero-Shot Generalization
              </text>
            </g>
          </g>
        </svg>
      );

    case 'moonknight-cv':
      return (
        <svg
          viewBox="0 0 460 190"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Neo-brutalist lunar remote sensing pipeline showing NASA PDS orbital image strip, 256x256 50% overlapping tiles, and Otsu shadow ground truth segmentation"
          className={className}
        >
          <defs>
            <clipPath id={`moon-card-clip-${uid}`}>
              <rect x="-44" y="-62" width="88" height="124" rx="12" />
            </clipPath>
          </defs>

          <rect width="460" height="190" fill="#F3EFE6" />

          {/* LEFT: Bauhaus Lunar Shadow Binarization Quadrants */}
          <g transform="translate(30, 22)">
            <rect width="128" height="146" rx="4" fill="#F37238" />
            {/* 4 Bauhaus Quarter-Circle Quadrants forming Eclipse/Crater Rim Geometry */}
            <g transform="translate(14, 23)">
              <rect width="50" height="50" fill="#0F294A" />
              <path d="M 50 0 L 50 50 A 50 50 0 0 1 0 0 Z" fill="#FFE600" />

              <rect x="50" y="0" width="50" height="50" fill="#FFE600" />
              <path d="M 50 0 L 100 0 A 50 50 0 0 1 50 50 Z" fill="#5C0909" />

              <rect x="0" y="50" width="50" height="50" fill="#5C0909" />
              <path d="M 0 100 L 0 50 A 50 50 0 0 1 50 100 Z" fill="#FFE600" />

              <rect x="50" y="50" width="50" height="50" fill="#FFE600" />
              <path d="M 50 100 L 50 50 A 50 50 0 0 1 100 100 Z" fill="#0F294A" />
            </g>
          </g>

          {/* CENTER: 256x256 Overlapping Tile Card with Otsu Shadow Rim Mask */}
          <g transform="translate(242, 96) rotate(-6)">
            <rect
              x="-46"
              y="-64"
              width="92"
              height="128"
              rx="8"
              fill="#FFFFFF"
              stroke="#0B0B0C"
              strokeWidth="2.4"
            />
            {/* Lunar Crater Rim Geometry */}
            <circle cx="0" cy="-14" r="24" fill="#FFE600" stroke="#0B0B0C" strokeWidth="2.2" />
            <path d="M 4 -37 A 24 24 0 0 1 4 9 A 18 24 0 0 0 4 -37 Z" fill="#0B0B0C" />
            {/* 256x256 Stride / Overlap Grid Lines */}
            <rect x="-26" y="22" width="52" height="5.5" rx="2" fill="#0B0B0C" />
            <rect x="-18" y="34" width="36" height="5" rx="2" fill="#0B0B0C" opacity="0.35" />

            <g clipPath={`url(#moon-card-clip-${uid})`}>
              <circle cx="48" cy="40" r="34" fill="#0B0B0C" />
              <circle cx="-46" cy="-42" r="22" fill="#0B0B0C" />
            </g>
          </g>

          {/* Overlapping Cobalt Disc with 50% Stride Slash */}
          <g transform="translate(296, 134)">
            <circle cx="0" cy="0" r="30" fill="#2563EB" fillOpacity="0.95" />
            <line
              x1="-17"
              y1="-14"
              x2="17"
              y2="14"
              stroke="#0B0B0C"
              strokeWidth="7.5"
              strokeLinecap="butt"
            />
          </g>

          {/* RIGHT: Otsu Thresholding Stylus & PDS XML Provenance Badge */}
          <g transform="translate(382, 88) rotate(26)">
            <path
              d="M -12 -46 L 12 -46 L 12 22 L 0 46 L -12 22 Z"
              fill="#16C16B"
              stroke="#16C16B"
              strokeWidth="16"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M -11 -44 L 11 -44 L 11 22 L 0 44 L -11 22 Z"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <line x1="-11" y1="-30" x2="11" y2="-30" stroke="#0B0B0C" strokeWidth="3" />
            <line x1="-11" y1="22" x2="11" y2="22" stroke="#0B0B0C" strokeWidth="3" />
          </g>

          {/* Sweeping Connecting Line */}
          <g>
            <path
              d="M 334 52 C 350 40, 344 26, 326 30 C 314 33, 306 44, 296 52"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <path
              d="M 294 42 L 290 57 L 306 54 Z"
              fill="#0B0B0C"
              stroke="#0B0B0C"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'hypergraph-survey':
    default:
      return (
        <svg
          viewBox="0 0 460 190"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Neo-brutalist hypergraph neural network illustration showing 3-node hyperedges, spectral modularity matrix decomposition, and HyperGT attention links"
          className={className}
        >
          <rect width="460" height="190" fill="#F3EFE6" />

          {/* LEFT: Higher-Order Hyperedge Cluster (3+ nodes enclosed in a shared hyperedge hull) */}
          <g transform="translate(32, 22)">
            <rect width="130" height="146" rx="4" fill="#0F294A" />

            {/* Hyperedge e1 (Amber pill hull enclosing nodes v1, v2, v3) */}
            <path
              d="M 22 28 C 22 18, 98 14, 98 28 C 98 48, 86 64, 46 64 C 22 64, 22 40, 22 28 Z"
              fill="#FFE600"
              opacity="0.88"
              stroke="#0B0B0C"
              strokeWidth="2"
            />

            {/* Hyperedge e2 (Cobalt hull enclosing nodes v2, v4, v5) */}
            <path
              d="M 36 60 C 58 54, 104 68, 104 96 C 104 122, 62 130, 42 120 C 26 112, 24 74, 36 60 Z"
              fill="#2563EB"
              opacity="0.85"
              stroke="#0B0B0C"
              strokeWidth="2"
            />

            {/* Graph Nodes */}
            <circle cx="44" cy="34" r="6.5" fill="#0B0B0C" />
            <circle cx="82" cy="32" r="6.5" fill="#0B0B0C" />
            <circle cx="56" cy="74" r="8" fill="#D92D20" stroke="#0B0B0C" strokeWidth="1.5" />
            <circle cx="86" cy="94" r="6.5" fill="#FAF9F6" stroke="#0B0B0C" strokeWidth="1.5" />
            <circle cx="48" cy="112" r="6.5" fill="#FAF9F6" stroke="#0B0B0C" strokeWidth="1.5" />

            <text x="65" y="138" textAnchor="middle" fill="#FAF9F6" fontSize="9" fontFamily="monospace" fontWeight="bold">
              8-MODEL HYPERGNN HULLS
            </text>
          </g>

          {/* CENTER: Evolution Pipeline (Spectral Convolution → Global Attention) */}
          <g transform="translate(182, 34)">
            {/* Spectral Convolutions Card */}
            <rect x="0" y="0" width="112" height="54" rx="4" fill="#FFFFFF" stroke="#0B0B0C" strokeWidth="2" />
            <rect x="6" y="6" width="100" height="16" fill="#F05228" stroke="#0B0B0C" strokeWidth="1.2" />
            <text x="56" y="18" textAnchor="middle" fill="#FAF9F6" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
              SPECTRAL (HGNN)
            </text>
            <text x="56" y="38" textAnchor="middle" fill="#52525B" fontSize="9" fontFamily="sans-serif" fontWeight="bold">
              Hypergraph Laplacian L
            </text>

            {/* Transition Arrow */}
            <path d="M 56 54 L 56 76" stroke="#0B0B0C" strokeWidth="2.4" />
            <polygon points="53,75 56,81 59,75" fill="#0B0B0C" />

            {/* Attention / HyperGT Card */}
            <rect x="0" y="82" width="112" height="54" rx="4" fill="#FFE600" stroke="#0B0B0C" strokeWidth="2" />
            <rect x="6" y="88" width="100" height="16" fill="#0F294A" stroke="#0B0B0C" strokeWidth="1.2" />
            <text x="56" y="100" textAnchor="middle" fill="#FAF9F6" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
              ATTENTION (HyperGT)
            </text>
            <text x="56" y="121" textAnchor="middle" fill="#0B0B0C" fontSize="9" fontFamily="sans-serif" fontWeight="bold">
              Global Transformer Bias
            </text>
          </g>

          {/* RIGHT: Spectral Modularity Matrix Bipartition & Research Directions */}
          <g transform="translate(318, 22)">
            {/* Modularity Matrix B Card */}
            <rect width="112" height="66" rx="4" fill="#FFFFFF" stroke="#0B0B0C" strokeWidth="2" />
            <rect x="6" y="6" width="100" height="16" fill="#16C16B" stroke="#0B0B0C" strokeWidth="1.2" />
            <text x="56" y="18" textAnchor="middle" fill="#0B0B0C" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
              MODULARITY MATRIX B
            </text>
            <text x="56" y="38" textAnchor="middle" fill="#0B0B0C" fontSize="8.5" fontFamily="monospace">
              B = A - (d·dᵀ)/(2m)
            </text>
            <text x="56" y="54" textAnchor="middle" fill="#52525B" fontSize="8" fontFamily="sans-serif" fontWeight="bold">
              Leading Eigenvector Split
            </text>

            {/* 3 HyperGT Research Bets Card */}
            <g transform="translate(0, 76)">
              <rect width="112" height="70" rx="4" fill="#FAF9F6" stroke="#0B0B0C" strokeWidth="2" />
              <text x="10" y="18" fill="#0F294A" fontSize="8" fontFamily="monospace" fontWeight="bold">
                3 HYPERGT DIRECTIONS:
              </text>
              <text x="10" y="34" fill="#27272A" fontSize="7.5" fontFamily="sans-serif">
                1. Structural Residuals
              </text>
              <text x="10" y="47" fill="#27272A" fontSize="7.5" fontFamily="sans-serif">
                2. Scale Inductive Biases
              </text>
              <text x="10" y="60" fill="#27272A" fontSize="7.5" fontFamily="sans-serif">
                3. Sparse Attention Scaler
              </text>
            </g>
          </g>
        </svg>
      );
  }
}

interface OutcomeGlyphProps {
  id: string;
}

export function BrutalistOutcomeGlyph({ id }: OutcomeGlyphProps) {
  switch (id) {
    case 'spec-to-pipeline':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="4" fill="#FFE600" stroke="#0B0B0C" strokeWidth="1.5" />
          <path d="M 8 8 L 20 8 A 12 12 0 0 1 8 20 Z" fill="#0B0B0C" />
          <path d="M 32 32 L 20 32 A 12 12 0 0 1 32 20 Z" fill="#0B0B0C" />
          <circle cx="26" cy="14" r="5" fill="#0F294A" />
        </svg>
      );
    case 'fair-benchmarking':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
          <circle cx="20" cy="20" r="18.5" fill="#2563EB" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(20,20) rotate(-30)">
            <line x1="-11" y1="0" x2="10" y2="0" stroke="#0B0B0C" strokeWidth="3.6" />
            <path d="M 0 -9 Q 4 -2 11 0 Q 4 2 0 9" fill="none" stroke="#0B0B0C" strokeWidth="3.6" />
          </g>
        </svg>
      );
    case 'uncertainty-refiner':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="4" fill="#F05228" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(7, 7)" fill="#5C0909">
            <path d="M 13 0 L 13 13 A 13 13 0 0 1 0 0 Z" />
            <path d="M 13 26 L 0 26 A 13 13 0 0 1 13 13 Z" />
            <path d="M 13 0 L 26 0 A 13 13 0 0 1 13 13 Z" />
            <path d="M 13 13 L 26 13 A 13 13 0 0 1 13 26 Z" />
          </g>
        </svg>
      );
    case 'hypergnn-survey':
    default:
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="4" fill="#16C16B" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(7, 7)" fill="#043314">
            <path d="M 0 0 L 13 0 A 13 13 0 0 1 0 13 Z" />
            <path d="M 26 0 L 26 13 A 13 13 0 0 1 13 0 Z" />
            <path d="M 0 26 L 0 13 A 13 13 0 0 1 13 26 Z" />
            <path d="M 26 26 L 13 26 A 13 13 0 0 1 26 13 Z" />
          </g>
        </svg>
      );
  }
}

interface SectionStampProps {
  variant:
    | 'vgnet-iiser'
    | 'iit-dhanbad'
    | 'ml-generative'
    | 'cv-remote-sensing'
    | 'graph-learning-theory'
    | 'computing-tools-extra';
}

export function BrutalistSectionStamp({ variant }: SectionStampProps) {
  switch (variant) {
    case 'iit-dhanbad':
      return (
        <svg viewBox="0 0 44 44" className="w-11 h-11 shrink-0" aria-hidden="true">
          <circle cx="22" cy="22" r="20.5" fill="#2563EB" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(22,22)" stroke="#0B0B0C" strokeWidth="4.2" strokeLinecap="butt">
            <line x1="0" y1="-13" x2="0" y2="13" />
            <line x1="-13" y1="0" x2="13" y2="0" />
            <line x1="-9.5" y1="-9.5" x2="9.5" y2="9.5" />
            <line x1="-9.5" y1="9.5" x2="9.5" y2="-9.5" />
          </g>
        </svg>
      );
    case 'vgnet-iiser':
      return (
        <svg viewBox="0 0 44 44" className="w-11 h-11 shrink-0" aria-hidden="true">
          <rect width="44" height="44" rx="4" fill="#F37238" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(8,8)">
            <path d="M 14 0 A 14 14 0 0 1 28 14 L 0 14 A 14 14 0 0 1 14 0 Z" fill="#5C0909" />
            <path d="M 0 28 L 0 14 A 14 14 0 0 1 14 28 Z" fill="#FFE600" />
            <path d="M 28 28 L 14 28 A 14 14 0 0 1 28 14 Z" fill="#5C0909" />
          </g>
        </svg>
      );
    case 'ml-generative':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="3" fill="#2563EB" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(6, 6)" fill="#FFFFFF">
            <path d="M 0 0 L 12 0 A 12 12 0 0 1 0 12 Z" />
            <path d="M 12 12 L 24 12 A 12 12 0 0 1 12 24 Z" />
            <circle cx="18" cy="6" r="4.5" fill="#FFE600" />
          </g>
        </svg>
      );
    case 'cv-remote-sensing':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="3" fill="#FFB703" stroke="#0B0B0C" strokeWidth="1.5" />
          <path d="M 6 6 L 26 6 A 20 20 0 0 1 6 26 Z" fill="#0B0B0C" />
          <circle cx="24" cy="24" r="5" fill="#F05228" />
        </svg>
      );
    case 'graph-learning-theory':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="16.5" fill="#16C16B" stroke="#0B0B0C" strokeWidth="1.5" />
          <circle cx="18" cy="18" r="10.5" fill="none" stroke="#0B0B0C" strokeWidth="3.2" />
          <circle cx="14.5" cy="15.5" r="1.8" fill="#0B0B0C" />
          <circle cx="21.5" cy="15.5" r="1.8" fill="#0B0B0C" />
          <path d="M 13 20 A 6 6 0 0 0 23 20" fill="none" stroke="#0B0B0C" strokeWidth="2.8" />
        </svg>
      );
    case 'computing-tools-extra':
    default:
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="3" fill="#B784FA" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(6, 6)" fill="#2E0461">
            <path d="M 0 24 L 0 12 A 12 12 0 0 1 12 0 L 12 12 L 0 12 Z" />
            <path d="M 12 0 L 24 0 A 12 12 0 0 1 12 12 Z" />
            <path d="M 12 12 L 24 12 A 12 12 0 0 1 12 24 Z" />
          </g>
        </svg>
      );
  }
}
