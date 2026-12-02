import { useCallback, useState } from 'react';
import { SITE_CONFIG } from './data/siteConfig';
import { getProgramById } from './utils/workshopHelpers';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgramListSection } from './components/ProgramListSection';
import { ProgramDetailSection } from './components/ProgramDetailSection';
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

  const handleNavigateToPrograms = useCallback(() => {
    scrollToElement('programs');
  }, []);

  const handleNavigateToParticipation = useCallback(() => {
    scrollToElement('participation');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-sand-canvas text-ink-primary">
      <Header
        brandName={SITE_CONFIG.brandName}
        browseLabel={SITE_CONFIG.navigation.browseLabel}
        participationLabel={SITE_CONFIG.navigation.participationLabel}
        onNavigateToPrograms={handleNavigateToPrograms}
        onNavigateToParticipation={handleNavigateToParticipation}
      />

      <main className="flex-1">
        <HeroSection hero={SITE_CONFIG.hero} onViewSteps={handleViewSteps} />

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
      </main>

      <Footer
        brandName={SITE_CONFIG.brandName}
        footerNotice={SITE_CONFIG.footerNotice}
      />
    </div>
  );
}
