import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { THEME_CLASSES } from '../theme/cardTheme';
import { TimelineVectorMark } from './GeometricVectorIcons';
import { Reveal } from './Reveal';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-[#09090B] text-[#FAFAFA]">
      <div className={`${THEME_CLASSES.container} py-16 sm:py-24`}>
        {/* Clean Closing CTA Card */}
        <Reveal variant="scale">
          <div className="obsidian-card p-6 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl">
                <div className="flex items-center gap-3.5">
                  <TimelineVectorMark variant="contact" className="w-11 h-11 shrink-0" />
                  <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
                    Let’s talk about research &amp; engineering roles.
                  </h2>
                </div>
                <p className="text-[15px] text-zinc-400 leading-relaxed">
                  Open to Machine Learning, Computer Vision, Generative AI, Data Science, Graph Learning, Applied Research, and Scientific Computing opportunities.
                </p>
                <p className="font-mono text-xs sm:text-[13px] text-zinc-500">
                  {PROFILE.email}
                  <span aria-hidden="true" className="mx-2 text-zinc-700">·</span>
                  {PROFILE.secondaryEmail}
                </p>
              </div>

              <div className="flex flex-col gap-3 shrink-0 w-full lg:w-auto">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="btn-primary-pill inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold min-h-[46px] whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Email Me</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-outline-pill inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium min-h-[46px] cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={PROFILE.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-pill flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium min-h-[42px] whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/[0.12] text-zinc-400 hover:text-white hover:border-white/30 transition-colors"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/[0.12] text-zinc-400 hover:text-white hover:border-white/30 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Quiet Editorial Footer Row */}
        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-[13px] text-zinc-500">
          <span>
            Ananda Jana · BS-MS I2 Data Science · IISER Thiruvananthapuram
          </span>
          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <a href="#capabilities" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
