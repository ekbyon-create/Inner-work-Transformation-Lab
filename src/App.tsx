import { useCallback, useState } from 'react';
import { SITE_CONFIG } from './data/siteConfig';
import { getProgramById } from './utils/workshopHelpers';
import { Header, type ActiveTab } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ShortsSection } from './components/ShortsSection';
import { ProgramListSection } from './components/ProgramListSection';
import { ProgramDetailSection } from './components/ProgramDetailSection';
import { ApplicationFormTab } from './components/ApplicationFormTab';
import { Footer } from './components/Footer';

function scrollToElement(elementId: string, focusAfter = false) {
  const target = document.getElementById(elementId);
  if (!target) {
    return;
  }
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (focusAfter) {
    target.focus({ preventScroll: true });
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [selectedProgramId, setSelectedProgramId] = useState<string>(
    SITE_CONFIG.programs[0].id
  );

  const selectedProgram = getProgramById(
    SITE_CONFIG.programs,
    selectedProgramId
  );

  const handleSelectProgram = useCallback((programId: string) => {
    setSelectedProgramId(programId);
    window.requestAnimationFrame(() => {
      scrollToElement('program-detail');
    });
  }, []);

  const handleBackToList = useCallback(() => {
    scrollToElement(`program-card-${selectedProgram.id}`, true);
  }, [selectedProgram.id]);

  const handleViewSteps = useCallback(() => {
    scrollToElement('workshop-steps');
  }, []);

  const handleNavigateToTop = useCallback(() => {
    setActiveTab('overview');
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const handleNavigateToPrograms = useCallback(() => {
    setActiveTab('overview');
    window.requestAnimationFrame(() => {
      scrollToElement('programs');
    });
  }, []);

  const handleNavigateToParticipation = useCallback(() => {
    setActiveTab('overview');
    window.requestAnimationFrame(() => {
      scrollToElement('participation');
    });
  }, []);

  const handleSelectApplicationTab = useCallback(() => {
    setActiveTab('apply');
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-sand-canvas text-ink-primary">
      <Header
        brandName={SITE_CONFIG.brandName}
        browseLabel={SITE_CONFIG.navigation.browseLabel}
        participationLabel={SITE_CONFIG.navigation.participationLabel}
        applicationTabLabel={SITE_CONFIG.navigation.applicationTabLabel}
        activeTab={activeTab}
        onNavigateToTop={handleNavigateToTop}
        onNavigateToPrograms={handleNavigateToPrograms}
        onNavigateToParticipation={handleNavigateToParticipation}
        onSelectApplicationTab={handleSelectApplicationTab}
      />

      <main className="flex-1">
        {activeTab === 'overview' ? (
          <>
            <HeroSection hero={SITE_CONFIG.hero} onViewSteps={handleViewSteps} />

            <ShortsSection shorts={SITE_CONFIG.shorts} />

            <ProgramListSection
              programs={SITE_CONFIG.programs}
              selectedProgramId={selectedProgram.id}
              sectionCopy={SITE_CONFIG.sectionCopy}
              onSelectProgram={handleSelectProgram}
            />

            <ProgramDetailSection
              program={selectedProgram}
              sectionCopy={SITE_CONFIG.sectionCopy}
              practiceInfo={SITE_CONFIG.practiceInfo}
              onBackToList={handleBackToList}
            />
          </>
        ) : (
          <ApplicationFormTab
            programs={SITE_CONFIG.programs}
            selectedProgram={selectedProgram}
            applicationTab={SITE_CONFIG.applicationTab}
            selectedBadgeLabel={SITE_CONFIG.sectionCopy.selectedBadgeLabel}
            onSelectProgram={setSelectedProgramId}
            onBackToOverview={handleNavigateToTop}
          />
        )}
      </main>

      <Footer
        brandName={SITE_CONFIG.brandName}
        footerNotice={SITE_CONFIG.footerNotice}
      />
    </div>
  );
}
