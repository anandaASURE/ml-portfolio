import { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(next);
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

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/85 backdrop-blur-md border-b border-white/[0.06]">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Crisp Monogram + Single-Line Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate('top');
            }
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-md"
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

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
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
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/[0.12] bg-[#111114] text-zinc-200 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Dedicated Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#0B0B0E]/95 backdrop-blur-lg px-5 py-4">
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
                className="flex items-center justify-between px-4 py-3 text-[15px] font-medium text-zinc-200 rounded-xl bg-[#141418] border border-white/[0.06] active:bg-white/10 min-h-[48px]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-500" aria-hidden="true" />
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href={PROFILE.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-outline-pill inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium min-h-[48px]"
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
                className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold min-h-[48px] rounded-full bg-white text-[#09090B] border border-white hover:bg-zinc-200 transition-colors"
              >
                Contact Me
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Subtle Hairline Scroll Progress */}
      <div
        aria-hidden="true"
        className="h-[1.5px] w-full bg-white/70 origin-left transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
