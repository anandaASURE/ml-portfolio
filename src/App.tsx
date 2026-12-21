/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { QuickProjectsModal } from './components/QuickProjectsModal';
import { SkillProjectsModal } from './components/SkillProjectsModal';
import {
  MajorSkill,
  ProjectCategory,
  RESEARCH_PROJECTS,
  ResearchProject,
} from './data/portfolioData';
import { THEME_CLASSES } from './theme/cardTheme';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ResearchProject | null>(null);
  const [selectedSheetId, setSelectedSheetId] = useState<string | undefined>(undefined);
  const [selectedSkill, setSelectedSkill] = useState<MajorSkill | null>(null);
  const [quickProjectsOpen, setQuickProjectsOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [expandedTechIds, setExpandedTechIds] = useState<Record<string, boolean>>({});
  const [highlightedProjectIds, setHighlightedProjectIds] = useState<string[]>([]);
  const [highlightedExperienceId, setHighlightedExperienceId] = useState<string | null>(null);

  // Sync browser Back/Forward with hash-based full-page project route
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project-page/')) {
        const id = hash.replace('#project-page/', '');
        const match = RESEARCH_PROJECTS.find((p) => p.id === id) || null;
        setSelectedProject(match);
      } else {
        setSelectedProject(null);
        setSelectedSheetId(undefined);
      }
    };

    syncFromHash();
    window.addEventListener('popstate', syncFromHash);
    return () => window.removeEventListener('popstate', syncFromHash);
  }, []);

  const handleSelectStudy = (study: ResearchProject, initialSheetId?: string) => {
    setSelectedSkill(null);
    setQuickProjectsOpen(false);
    setSelectedProject(study);
    setSelectedSheetId(initialSheetId);
    window.history.pushState(null, '', `#project-page/${study.id}`);
  };

  const handleBackToProjects = () => {
    setSelectedProject(null);
    setSelectedSheetId(undefined);
    window.history.pushState(null, '', '#projects');
    window.setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleToggleTechExpand = (studyId: string) => {
    setExpandedTechIds((prev) => ({
      ...prev,
      [studyId]: !prev[studyId],
    }));
  };

  const navigateAndOpenProject = (project: ResearchProject) => {
    handleSelectStudy(project);
  };

  const handleSelectIiserTvm = () => {
    setSelectedProject(null);
    setProjectFilter('all');
    const iiserProjectIds = ['moonknight-cv', 'traffic-forecasting'];
    setHighlightedProjectIds(iiserProjectIds);
    window.setTimeout(() => {
      setHighlightedProjectIds((current) =>
        current.join(',') === iiserProjectIds.join(',') ? [] : current
      );
    }, 2600);

    window.setTimeout(() => {
      const target =
        document.getElementById('project-moonknight-cv') ||
        document.getElementById('projects');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 90);
  };

  const handleSelectIitDhanbad = () => {
    setSelectedProject(null);
    const expId = 'iit-dhanbad';
    setHighlightedExperienceId(expId);
    window.setTimeout(() => {
      setHighlightedExperienceId((current) => (current === expId ? null : current));
    }, 2600);

    window.setTimeout(() => {
      const target =
        document.getElementById('experience-iit-dhanbad') ||
        document.getElementById('experience');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  const handleJumpToSection = (sectionId: string) => {
    const wasInProject = selectedProject !== null;
    setSelectedSkill(null);
    setQuickProjectsOpen(false);
    setSelectedProject(null);
    setSelectedSheetId(undefined);
    if (wasInProject) {
      window.history.pushState(null, '', sectionId === 'top' ? '#' : `#${sectionId}`);
    }
    window.setTimeout(() => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, wasInProject ? 80 : 30);
  };

  const handleExploreWork = () => {
    if (window.matchMedia('(max-width: 767px)').matches) {
      setQuickProjectsOpen(true);
      return;
    }
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${THEME_CLASSES.pageBg} text-[#FAFAFA]`}>
      <Navbar onNavigate={handleJumpToSection} />
      <main className="flex-1">
        {selectedProject ? (
          <ProjectDetailPage
            project={selectedProject}
            initialSheetId={selectedSheetId}
            onBack={handleBackToProjects}
            onSelectProject={(project) => handleSelectStudy(project)}
          />
        ) : (
          <>
            <HeroSection
              onExploreWork={handleExploreWork}
              onOpenQuickProjects={() => setQuickProjectsOpen(true)}
              onSelectSkill={(skill) => setSelectedSkill(skill)}
              onSelectIiserTvm={handleSelectIiserTvm}
              onSelectIitDhanbad={handleSelectIitDhanbad}
            />
            <CapabilitiesSection onSelectSkill={(skill) => setSelectedSkill(skill)} />
            <CaseStudiesSection
              filter={projectFilter}
              onFilterChange={setProjectFilter}
              expandedTechIds={expandedTechIds}
              highlightedProjectIds={highlightedProjectIds}
              onToggleTechExpand={handleToggleTechExpand}
              onSelectStudy={handleSelectStudy}
            />
            <ExperienceSection highlightedExperienceId={highlightedExperienceId} />
          </>
        )}
      </main>
      <ContactFooter />
      <QuickProjectsModal
        isOpen={quickProjectsOpen}
        onClose={() => setQuickProjectsOpen(false)}
        onSelectProject={navigateAndOpenProject}
        onJumpToSection={handleJumpToSection}
      />
      <SkillProjectsModal
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
        onOpenProject={navigateAndOpenProject}
        onJumpToExperience={() => handleJumpToSection('experience')}
      />
    </div>
  );
}
