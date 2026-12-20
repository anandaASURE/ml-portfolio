/**
 * Obsidian Dark Editorial Theme Tokens
 * ------------------------------------
 * Centralized surface tints and icon accents aligned with the dark carbon palette.
 * Keeps subtle domain color coding without neon clutter.
 */
export type CardTintTone = 'indigo' | 'amber' | 'rose' | 'emerald' | 'slate';

export const THEME_CLASSES = {
  pageBg: 'bg-[#09090B]',
  heroSectionBg: 'bg-obsidian-grid',
  sectionBg: 'bg-[#09090B]',
  elevatedSurface: 'bg-[#111114]',
  cardBorder: 'border border-white/[0.08]',
  cardHover: 'obsidian-card-interactive',
  container: 'w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10',
};

export function getProjectPreviewBg(category: 'generative-ml' | 'computer-vision' | 'graph-learning'): string {
  switch (category) {
    case 'generative-ml':
      return 'bg-gradient-to-br from-[#161527] via-[#12121D] to-[#0E0E15]';
    case 'computer-vision':
      return 'bg-gradient-to-br from-[#1E1A11] via-[#15130E] to-[#0E0D0B]';
    case 'graph-learning':
      return 'bg-gradient-to-br from-[#201215] via-[#160E10] to-[#0F0B0C]';
  }
}

export function getCategoryAccentText(category: 'generative-ml' | 'computer-vision' | 'graph-learning'): string {
  switch (category) {
    case 'generative-ml':
      return 'text-[#A5B4FC]';
    case 'computer-vision':
      return 'text-[#FCD34D]';
    case 'graph-learning':
      return 'text-[#FDA4AF]';
  }
}

export function getCategoryIconBox(tone: CardTintTone): string {
  switch (tone) {
    case 'indigo':
      return 'bg-[#6366F1]/12 border-[#6366F1]/25 text-[#818CF8]';
    case 'amber':
      return 'bg-[#F59E0B]/12 border-[#F59E0B]/25 text-[#FBBF24]';
    case 'rose':
      return 'bg-[#F43F5E]/12 border-[#F43F5E]/25 text-[#FB7185]';
    case 'emerald':
      return 'bg-[#10B981]/12 border-[#10B981]/25 text-[#34D399]';
    case 'slate':
    default:
      return 'bg-[#3B82F6]/12 border-[#3B82F6]/25 text-[#60A5FA]';
  }
}
