/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { QuickProjectsModal } from './components/QuickProjectsModal';
import { SkillProjectsModal } from './components/SkillProjectsModal';
import { MajorSkill, ProjectCategory, ResearchProject } from './data/portfolioData';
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

  const handleSelectStudy = (study: ResearchProject, initialSheetId?: string) => {
    setSelectedProject(study);
    setSelectedSheetId(initialSheetId);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    setSelectedSheetId(undefined);
  };

  const handleToggleTechExpand = (studyId: string) => {
    setExpandedTechIds((prev) => ({
      ...prev,
      [studyId]: !prev[studyId],
    }));
  };

  const navigateAndOpenProject = (project: ResearchProject) => {
    setSelectedSkill(null);
    setQuickProjectsOpen(false);
    setProjectFilter('all');

    setExpandedTechIds((prev) => ({
      ...prev,
      [project.id]: true,
    }));

    setHighlightedProjectIds([project.id]);
    window.setTimeout(() => {
      setHighlightedProjectIds((current) =>
        current.length === 1 && current[0] === project.id ? [] : current
      );
    }, 2200);

    window.setTimeout(() => {
      const el = document.getElementById(`project-${project.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      window.setTimeout(() => {
        handleSelectStudy(project);
      }, 260);
    }, 90);
  };

  const handleSelectIiserTvm = () => {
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
    setSelectedSkill(null);
    setQuickProjectsOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
  };

  const handleExploreWork = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${THEME_CLASSES.pageBg} text-[#FAFAFA]`}>
      <Navbar />
      <main className="flex-1">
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
      </main>
      <ContactFooter />
      <CaseStudyModal
        project={selectedProject}
        initialSheetId={selectedSheetId}
        onClose={handleCloseModal}
      />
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
