type WireframeVariant =
  | 'tall-frame'
  | 'pill-bars'
  | 'dial-ticks'
  | 'stacked-sheets'
  | 'grid-mesh'
  | 'corner-arc';

interface BentoWireframeArtProps {
  variant: WireframeVariant;
  className?: string;
}

/* Lightweight low-opacity monochrome SVG watermarks modeled directly on the reference bento cards */
export function BentoWireframeArt({ variant, className = '' }: BentoWireframeArtProps) {
  const baseClass = `pointer-events-none select-none absolute ${className}`;

  switch (variant) {
    case 'tall-frame':
      return (
        <svg
          viewBox="0 0 220 260"
          fill="none"
          aria-hidden="true"
          className={`${baseClass} right-0 bottom-0 w-[85%] h-auto`}
        >
          <rect
            x="48"
            y="24"
            width="196"
            height="270"
            rx="30"
            fill="rgba(255,255,255,0.025)"
            stroke="rgba(255,255,255,0.11)"
            strokeWidth="2.5"
          />
          <rect x="108" y="42" width="56" height="10" rx="5" fill="rgba(255,255,255,0.08)" />
          <rect x="74" y="138" width="144" height="58" rx="22" fill="rgba(255,255,255,0.045)" />
          <line x1="48" y1="88" x2="220" y2="88" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
          <circle cx="48" cy="186" r="14" fill="rgba(255,255,255,0.08)" />
          <circle cx="48" cy="88" r="12" fill="rgba(255,255,255,0.07)" />
          <path
            d="M22 104 L52 94 L42 126 L35 113 Z"
            fill="rgba(255,255,255,0.13)"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'pill-bars':
      return (
        <svg
          viewBox="0 0 260 110"
          fill="none"
          aria-hidden="true"
          className={`${baseClass} left-0 right-0 top-2 w-full h-auto`}
        >
          <rect x="-18" y="12" width="218" height="32" rx="16" fill="rgba(255,255,255,0.06)" />
          <circle cx="178" cy="28" r="10" fill="rgba(255,255,255,0.09)" />
          <circle cx="154" cy="28" r="4" fill="rgba(255,255,255,0.12)" />
          <circle cx="140" cy="28" r="4" fill="rgba(255,255,255,0.08)" />
          <rect x="-18" y="58" width="96" height="28" rx="14" fill="rgba(255,255,255,0.05)" />
          <circle cx="56" cy="72" r="9" fill="rgba(255,255,255,0.09)" />
        </svg>
      );

    case 'dial-ticks':
      return (
        <svg
          viewBox="0 0 220 150"
          fill="none"
          aria-hidden="true"
          className={`${baseClass} inset-x-0 top-0 w-full h-auto`}
        >
          <path
            d="M16 -6 A98 98 0 0 0 204 -6"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="18"
          />
          {Array.from({ length: 11 }).map((_, idx) => {
            const angle = Math.PI * (0.14 + idx * 0.072);
            const x1 = 110 + Math.cos(angle) * 76;
            const y1 = -4 + Math.sin(angle) * 76;
            const x2 = 110 + Math.cos(angle) * 92;
            const y2 = -4 + Math.sin(angle) * 92;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            );
          })}
          <line x1="110" y1="0" x2="110" y2="62" stroke="rgba(255,255,255,0.16)" strokeWidth="2.5" />
          <rect
            x="92"
            y="58"
            width="36"
            height="48"
            rx="8"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.5"
          />
          <path
            d="M103 82 L108 87 L118 76"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'stacked-sheets':
      return (
        <svg
          viewBox="0 0 420 150"
          fill="none"
          aria-hidden="true"
          className={`${baseClass} right-0 bottom-0 w-full h-auto`}
        >
          <path
            d="M90 135 Q215 62 365 98"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <g transform="translate(22 72) rotate(-14)">
            <rect
              width="72"
              height="92"
              rx="10"
              fill="rgba(255,255,255,0.035)"
              stroke="rgba(255,255,255,0.11)"
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="6" fill="rgba(255,255,255,0.12)" />
            <circle cx="72" cy="0" r="6" fill="rgba(255,255,255,0.12)" />
          </g>
          <g transform="translate(262 34) rotate(-6)">
            <rect
              width="78"
              height="128"
              rx="14"
              fill="rgba(255,255,255,0.045)"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
            />
          </g>
          <g transform="translate(324 22) rotate(4)">
            <rect
              width="86"
              height="136"
              rx="16"
              fill="rgba(255,255,255,0.06)"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="2"
            />
            <rect x="26" y="12" width="34" height="6" rx="3" fill="rgba(255,255,255,0.11)" />
          </g>
          <path
            d="M174 88 L196 76 L190 100 L184 91 Z"
            fill="rgba(255,255,255,0.14)"
          />
        </svg>
      );

    case 'grid-mesh':
      return (
        <svg
          viewBox="0 0 180 140"
          fill="none"
          aria-hidden="true"
          className={`${baseClass} right-0 bottom-0 w-[132px] h-auto`}
        >
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const highlighted = (r === 1 && c === 2) || (r === 2 && c === 1) || (r === 2 && c === 2);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={28 + c * 36}
                  y={16 + r * 30}
                  width="28"
                  height="22"
                  rx="5"
                  fill={highlighted ? 'rgba(255,255,255,0.075)' : 'rgba(255,255,255,0.025)'}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.2"
                />
              );
            })
          )}
        </svg>
      );

    case 'corner-arc':
      return (
        <svg
          viewBox="0 0 160 120"
          fill="none"
          aria-hidden="true"
          className={`${baseClass} right-0 bottom-0 w-[124px] h-auto`}
        >
          <circle cx="145" cy="115" r="46" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" />
          <circle cx="145" cy="115" r="72" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
          <circle cx="145" cy="115" r="98" stroke="rgba(255,255,255,0.035)" strokeWidth="1.5" />
          <circle cx="98" cy="54" r="4" fill="rgba(255,255,255,0.12)" />
        </svg>
      );
  }
}
