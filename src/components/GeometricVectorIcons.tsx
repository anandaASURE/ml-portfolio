/**
 * Custom lightweight Bauhaus / Neo-Brutalist geometric vector icons
 * designed specifically for dark obsidian surfaces (transparent backgrounds only).
 * Inspired by bold flat color-blocking, quarter-circle geometry, and thick
 * colored sticker-outline silhouettes.
 */

export type SkillVectorVariant =
  | 'ml-genai'
  | 'cv'
  | 'graph-math'
  | 'data-computing'
  | 'languages-tools';

export function SkillVectorIcon({
  variant,
  className = 'w-12 h-12 shrink-0',
}: {
  variant: SkillVectorVariant;
  className?: string;
}) {
  switch (variant) {
    case 'ml-genai':
      // Bauhaus neural brain with thick indigo-pink sticker halo & colorful geometric lobes
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Outer bold colored sticker halo (transparent background, no white) */}
          <path
            d="M21 15C14 15 10 21 10 27C8 30 8 36 11 40C11 46 16 51 23 51H41C48 51 53 46 53 40C56 36 56 30 54 27C54 21 50 15 43 15C40 11 35 9 32 9C29 9 24 11 21 15Z"
            fill="#6366F1"
          />
          {/* Left hemisphere: bright yellow + orange Bauhaus lobes */}
          <path
            d="M31 15C25 15 21 18 20 22C16 22 14 26 15 30C13 33 14 38 17 40C17 44 21 47 26 47H31V15Z"
            fill="#FFE600"
            stroke="#0B0B0C"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Lower-left orange quarter-circle accent */}
          <path d="M17 40A10 10 0 0 0 27 47V37H17Z" fill="#F37238" />
          {/* Right hemisphere: cobalt blue + hot pink lobes */}
          <path
            d="M33 15C39 15 43 18 44 22C48 22 50 26 49 30C51 33 50 38 47 40C47 44 43 47 38 47H33V15Z"
            fill="#2563EB"
            stroke="#0B0B0C"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Upper-right pink quarter-circle lobe */}
          <path d="M33 15H41A8 8 0 0 1 44 23H33Z" fill="#FB7185" />
          {/* Inner neural circuit paths & nodes */}
          <path d="M22 28H27L31 24" stroke="#0B0B0C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M42 35H37L33 39" stroke="#FFE600" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="21" cy="28" r="2.8" fill="#0B0B0C" />
          <circle cx="43" cy="35" r="2.8" fill="#FFE600" stroke="#0B0B0C" strokeWidth="1.5" />
          <circle cx="32" cy="18" r="3" fill="#38D27A" stroke="#0B0B0C" strokeWidth="1.8" />
        </svg>
      );

    case 'cv':
      // Directly inspired by the attached orange-framed quarter-circle eclipse tile + cobalt lens slash
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Terracotta orange framed square (exact palette nod, transparent around it) */}
          <rect x="6" y="8" width="44" height="44" rx="5" fill="#F37238" />
          {/* Inner 2x2 Bauhaus quarter-circle quadrants */}
          <g transform="translate(12, 14)">
            <rect width="16" height="16" fill="#0F294A" />
            <path d="M16 0V16A16 16 0 0 1 0 0Z" fill="#FFE600" />
            <rect x="16" width="16" height="16" fill="#FFE600" />
            <path d="M16 0H32A16 16 0 0 1 16 16Z" fill="#5C0909" />
            <rect y="16" width="16" height="16" fill="#5C0909" />
            <path d="M0 32V16A16 16 0 0 1 16 32Z" fill="#FFE600" />
            <rect x="16" y="16" width="16" height="16" fill="#FFE600" />
            <path d="M16 32V16A16 16 0 0 1 32 32Z" fill="#0F294A" />
          </g>
          {/* Overlapping cobalt blue lens disc with bold diagonal slash */}
          <circle cx="46" cy="44" r="12" fill="#2563EB" />
          <line x1="39" y1="38" x2="53" y2="50" stroke="#0B0B0C" strokeWidth="4.2" strokeLinecap="butt" />
          {/* Tiny yellow rim highlight */}
          <circle cx="46" cy="44" r="4" fill="#FFE600" opacity="0.22" />
        </svg>
      );

    case 'graph-math':
      // Shared yellow & pink hyperedge hulls with cobalt/green vertices + sweeping arc
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Outer tilted cobalt hyperedge hull */}
          <path
            d="M12 20C10 10 42 6 48 16C54 26 42 36 24 34C14 33 13 26 12 20Z"
            fill="#2563EB"
            stroke="#0B0B0C"
            strokeWidth="2"
          />
          {/* Shared yellow overlapping hyperedge hull */}
          <path
            d="M18 32C28 24 54 30 56 44C58 55 34 59 20 50C12 45 12 37 18 32Z"
            fill="#FFE600"
            stroke="#0B0B0C"
            strokeWidth="2"
          />
          {/* Curved pink connector arc */}
          <path d="M16 14C6 22 6 42 18 50" stroke="#FB7185" strokeWidth="3.5" strokeLinecap="round" />
          {/* Graph vertices */}
          <circle cx="23" cy="21" r="4.8" fill="#38D27A" stroke="#0B0B0C" strokeWidth="2" />
          <circle cx="41" cy="18" r="4.2" fill="#F37238" stroke="#0B0B0C" strokeWidth="2" />
          <circle cx="33" cy="34" r="5.6" fill="#E11D48" stroke="#0B0B0C" strokeWidth="2.2" />
          <circle cx="46" cy="45" r="4.4" fill="#0F294A" stroke="#0B0B0C" strokeWidth="2" />
          <circle cx="25" cy="45" r="4.4" fill="#2563EB" stroke="#0B0B0C" strokeWidth="2" />
        </svg>
      );

    case 'data-computing':
      // Bauhaus stacked HDF5 bars + rising chart with green sticker-outlined trend arrow
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Deep navy base plate */}
          <rect x="8" y="46" width="48" height="9" rx="3" fill="#0F294A" stroke="#2563EB" strokeWidth="1.8" />
          {/* Chart bars in vibrant flat colors */}
          <rect x="11" y="30" width="10" height="16" rx="2" fill="#F37238" stroke="#0B0B0C" strokeWidth="2" />
          <rect x="26" y="21" width="10" height="25" rx="2" fill="#FFE600" stroke="#0B0B0C" strokeWidth="2" />
          <rect x="41" y="12" width="10" height="34" rx="2" fill="#FB7185" stroke="#0B0B0C" strokeWidth="2" />
          {/* Green sticker-outlined trend arrow echoing reference pencil */}
          <path
            d="M11 23L27 14L37 19L53 8"
            stroke="#38D27A"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 23L27 14L37 19L53 8"
            stroke="#0B0B0C"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M46 7L54 7.5L52 15.5"
            fill="#38D27A"
            stroke="#0B0B0C"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="11" cy="23" r="3" fill="#FFE600" stroke="#0B0B0C" strokeWidth="1.8" />
        </svg>
      );

    case 'languages-tools':
    default:
      // Direct creative tribute to the attached green-outlined pencil + bold geometric code chevron
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Cobalt & Pink geometric bracket accent behind pencil */}
          <path
            d="M21 19L9 32L21 45"
            stroke="#2563EB"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 19L9 32L21 45"
            stroke="#0B0B0C"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Orange small terminal dot / cursor */}
          <rect x="44" y="45" width="12" height="6" rx="2" fill="#FFE600" stroke="#0B0B0C" strokeWidth="1.8" />
          {/* Tilted green sticker-outlined drafting pencil (matching attached image style) */}
          <g transform="translate(39, 29) rotate(28)">
            <path
              d="M-6 -20H6V11L0 22L-6 11Z"
              fill="#38D27A"
              stroke="#38D27A"
              strokeWidth="9"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M-5.5 -19H5.5V10.5L0 20.5L-5.5 10.5Z"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <line x1="-5.5" y1="-12" x2="5.5" y2="-12" stroke="#0B0B0C" strokeWidth="2.2" />
            <line x1="-5.5" y1="10.5" x2="5.5" y2="10.5" stroke="#0B0B0C" strokeWidth="2.2" />
          </g>
          {/* Small pink accent node */}
          <circle cx="19" cy="14" r="3.5" fill="#FB7185" />
        </svg>
      );
  }
}

/**
 * Larger subtle Bauhaus geometric artwork tucked into card corners
 * (transparent background, low-to-medium opacity so text stays ultra-legible).
 */
export function SkillCornerMotif({
  variant,
  className = 'pointer-events-none select-none absolute -right-3 -bottom-3 w-32 h-32',
}: {
  variant: SkillVectorVariant;
  className?: string;
}) {
  switch (variant) {
    case 'ml-genai':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={`${className} opacity-25`} aria-hidden="true">
          <path d="M120 20A52 52 0 1 0 120 124" stroke="#818CF8" strokeWidth="14" />
          <circle cx="76" cy="48" r="14" fill="#FB7185" />
          <path d="M36 96A32 32 0 0 1 68 64V96Z" fill="#FFE600" />
          <circle cx="88" cy="86" r="10" fill="#2563EB" />
        </svg>
      );
    case 'cv':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={`${className} opacity-25`} aria-hidden="true">
          <rect x="44" y="40" width="76" height="76" rx="10" fill="#F37238" />
          <path d="M44 116A58 58 0 0 1 102 58V116Z" fill="#FFE600" />
          <circle cx="48" cy="44" r="24" fill="#2563EB" />
          <line x1="34" y1="32" x2="62" y2="56" stroke="#0B0B0C" strokeWidth="8" />
        </svg>
      );
    case 'graph-math':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={`${className} opacity-25`} aria-hidden="true">
          <path d="M24 88C24 44 96 28 116 64C128 84 96 116 58 112C34 110 24 100 24 88Z" fill="#2563EB" />
          <path d="M62 48L102 36L88 94Z" stroke="#FFE600" strokeWidth="6" strokeLinejoin="round" />
          <circle cx="62" cy="48" r="9" fill="#38D27A" />
          <circle cx="102" cy="36" r="8" fill="#FB7185" />
          <circle cx="88" cy="94" r="10" fill="#F37238" />
        </svg>
      );
    case 'data-computing':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={`${className} opacity-20`} aria-hidden="true">
          <rect x="24" y="74" width="22" height="46" rx="4" fill="#F37238" />
          <rect x="54" y="50" width="22" height="70" rx="4" fill="#FFE600" />
          <rect x="84" y="28" width="22" height="92" rx="4" fill="#38D27A" />
        </svg>
      );
    case 'languages-tools':
    default:
      return (
        <svg viewBox="0 0 120 120" fill="none" className={`${className} opacity-20`} aria-hidden="true">
          <path d="M52 28L26 56L52 84" stroke="#FB7185" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M84 22L104 42L66 102L46 82Z" fill="#38D27A" />
          <circle cx="84" cy="96" r="11" fill="#FFE600" />
        </svg>
      );
  }
}

/**
 * Compact bespoke Bauhaus vector badges for Hero Research Highlight cards,
 * Experience Timeline entries, Education, and Contact footer.
 * Zero white backgrounds — transparent root SVGs only.
 */
export function HighlightVectorBadge({
  id,
  className = 'w-10 h-10 shrink-0',
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case 'spec-to-pipeline':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="40" height="40" rx="6" fill="#F37238" />
          <path d="M8 8H22A14 14 0 0 1 8 22Z" fill="#FFE600" />
          <path d="M36 36H22A14 14 0 0 1 36 22Z" fill="#0F294A" />
          <circle cx="29" cy="15" r="6" fill="#FFE600" />
          <circle cx="15" cy="29" r="5" fill="#5C0909" />
        </svg>
      );
    case 'fair-benchmarking':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="20" width="9" height="19" rx="2" fill="#2563EB" />
          <rect x="17.5" y="12" width="9" height="27" rx="2" fill="#FFE600" />
          <rect x="30" y="6" width="9" height="33" rx="2" fill="#FB7185" />
          <line x1="3" y1="39" x2="41" y2="39" stroke="#38D27A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'uncertainty-refiner':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <circle cx="17" cy="22" r="12" fill="#6366F1" />
          <circle cx="26" cy="18" r="11" fill="#FB7185" opacity="0.92" />
          <circle cx="25" cy="27" r="9.5" fill="#FFE600" />
          <path d="M25 22L28 28L22 28Z" fill="#0B0B0C" />
        </svg>
      );
    case 'hypergnn-survey':
    default:
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path d="M8 22C8 10 34 6 36 18C38 30 28 38 14 34C9 32 8 27 8 22Z" fill="#38D27A" />
          <path d="M16 14L31 18L22 31Z" stroke="#0B0B0C" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="16" cy="14" r="4" fill="#FFE600" stroke="#0B0B0C" strokeWidth="1.8" />
          <circle cx="31" cy="18" r="4" fill="#F37238" stroke="#0B0B0C" strokeWidth="1.8" />
          <circle cx="22" cy="31" r="4.5" fill="#2563EB" stroke="#0B0B0C" strokeWidth="1.8" />
        </svg>
      );
  }
}

export function TimelineVectorMark({
  variant,
  className = 'w-9 h-9 shrink-0',
}: {
  variant: 'vgnet-iiser' | 'iit-dhanbad' | 'education' | 'contact';
  className?: string;
}) {
  switch (variant) {
    case 'vgnet-iiser':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" fill="#F37238" />
          <path d="M7 20A13 13 0 0 1 33 20Z" fill="#5C0909" />
          <path d="M7 33V20A13 13 0 0 1 20 33Z" fill="#FFE600" />
          <path d="M33 33H20A13 13 0 0 1 33 20Z" fill="#0F294A" />
        </svg>
      );
    case 'iit-dhanbad':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#2563EB" />
          <path d="M12 14L28 14L20 28Z" stroke="#FFE600" strokeWidth="3.2" strokeLinejoin="round" />
          <circle cx="12" cy="14" r="3.6" fill="#38D27A" />
          <circle cx="28" cy="14" r="3.6" fill="#FB7185" />
          <circle cx="20" cy="28" r="3.8" fill="#FFE600" />
        </svg>
      );
    case 'education':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M20 7L36 15L20 23L4 15Z" fill="#38D27A" stroke="#0B0B0C" strokeWidth="2" strokeLinejoin="round" />
          <path d="M10 19V28C10 31 15 34 20 34C25 34 30 31 30 28V19L20 24Z" fill="#FFE600" stroke="#0B0B0C" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="35" cy="24" r="3" fill="#FB7185" />
        </svg>
      );
    case 'contact':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 22L40 9L30 40L21 27L7 22Z"
            fill="#FFE600"
            stroke="#0B0B0C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M21 27L40 9" stroke="#F37238" strokeWidth="3" strokeLinecap="round" />
          <circle cx="11" cy="36" r="5" fill="#2563EB" />
          <circle cx="39" cy="36" r="4" fill="#38D27A" />
        </svg>
      );
  }
}
