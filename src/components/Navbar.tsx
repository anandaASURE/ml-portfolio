import { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, MoreVertical, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(next);
      setIsScrolled(scrollTop > 36);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const navLinks = [
    { label: 'About', href: '#top' },
    { label: 'Skills', href: '#capabilities' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
  ];

  const hideMobileChrome = isScrolled && !mobileOpen;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:bg-[#09090B]/85 md:backdrop-blur-md md:border-b md:border-white/[0.06] md:pointer-events-auto ${
        hideMobileChrome
          ? 'max-md:bg-transparent max-md:border-b max-md:border-transparent max-md:backdrop-blur-none max-md:pointer-events-none'
          : 'max-md:bg-[#0e0e12]/60 max-md:backdrop-blur-xl max-md:border-b max-md:border-white/[0.1] max-md:shadow-[inset_0_-1px_0_rgba(255,255,255,0.04)]'
      }`}
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Crisp Monogram + Single-Line Wordmark (swipes away left on mobile scroll) */}
        <a
          href="#top"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate('top');
            }
          }}
          className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            hideMobileChrome
              ? 'max-md:-translate-x-8 max-md:opacity-0 max-md:pointer-events-none'
              : 'max-md:translate-x-0 max-md:opacity-100'
          }`}
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white text-[#09090B] font-display text-xs font-extrabold tracking-tight transition-transform duration-150 group-hover:scale-105">
            AJ
          </span>
          <span className="font-display text-[17px] sm:text-lg font-bold tracking-tight text-white">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Zone 2: Clean Typography Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(link.href.replace('#', ''));
                }
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Glassmorphic 3-Dot Trigger */}
        <div className="flex items-center gap-2.5 shrink-0 pointer-events-auto">
          <a
            href="#contact"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('contact');
              }
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 min-h-[40px] rounded-full bg-white text-[#09090B] border border-white hover:bg-zinc-200 transition-colors"
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.18] bg-[#141418]/70 backdrop-blur-xl text-zinc-100 hover:text-white hover:border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_10px_24px_-8px_rgba(0,0,0,0.85)] transition-all cursor-pointer active:scale-95"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <MoreVertical className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Dedicated Mobile Frosted Glass Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mx-4 mb-2 rounded-2xl border border-white/[0.14] bg-[#111115]/86 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_24px_56px_-16px_rgba(0,0,0,0.92)] p-3 pointer-events-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(link.href.replace('#', ''));
                  }
                }}
                className="flex items-center justify-between px-4 py-2.5 text-[14.5px] font-medium text-zinc-100 rounded-xl bg-white/[0.05] border border-white/[0.08] active:bg-white/12 min-h-[44px]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" aria-hidden="true" />
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-1.5">
              <a
                href={PROFILE.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-outline-pill inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium min-h-[44px]"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Resume</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  setMobileOpen(false);
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('contact');
                  }
                }}
                className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold min-h-[44px] rounded-full bg-white text-[#09090B] border border-white hover:bg-zinc-200 transition-colors"
              >
                Contact Me
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Subtle Hairline Scroll Progress (hidden on mobile when floating 3-dot mode is active) */}
      <div
        aria-hidden="true"
        className={`h-[1.5px] w-full bg-white/70 origin-left transition-all duration-150 ease-out ${
          hideMobileChrome ? 'max-md:opacity-0' : 'max-md:opacity-100'
        }`}
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
