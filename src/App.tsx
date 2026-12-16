import { useState } from 'react';
import { ContactSection, type PrefillContactData } from './components/ContactSection';
import { DictamenNifView } from './components/DictamenNifView';
import { Footer, type LegalModalType } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HeroVideoSection } from './components/HeroVideoSection';
import { MethodologySection } from './components/MethodologySection';
import { MetricsBand } from './components/MetricsBand';
import { Navbar, type ActiveScreen } from './components/Navbar';
import { PillarsSection } from './components/PillarsSection';
import { PracticeModal } from './components/PracticeModal';
import type { PracticeId, PracticePillar } from './data/firmData';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('home');
  const [activePracticeId, setActivePracticeId] =
    useState<PracticeId>('corporativo');
  const [selectedPillar, setSelectedPillar] = useState<PracticePillar | null>(null);
  const [legalModal, setLegalModal] = useState<LegalModalType | null>(null);
  const [contactPrefill, setContactPrefill] =
    useState<PrefillContactData | null>(null);

  const scrollToSection = (sectionId: string) => {
    const attemptScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    if (activeScreen !== 'home') {
      setActiveScreen('home');
      window.setTimeout(attemptScroll, 60);
    } else {
      attemptScroll();
    }
  };

  const handleOpenDictamen = () => {
    setActiveScreen('dictamen');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestConsultationForArea = (areaName: string) => {
    setSelectedPillar(null);
    setContactPrefill({ area: areaName });
    scrollToSection('contacto');
  };

  const handleSelectPillarFromFooter = (pillar: PracticePillar) => {
    setActivePracticeId(pillar.id);
    setSelectedPillar(pillar);
  };

  const handleSendDiagnosticToContact = (area: string, summary: string) => {
    setContactPrefill({ area, notes: summary });
    setActiveScreen('home');
    window.setTimeout(() => {
      const el = document.getElementById('contacto');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1220]">
      <Navbar
        activeScreen={activeScreen}
        onNavigateSection={scrollToSection}
        onSelectScreen={(screen) => {
          setActiveScreen(screen);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onRequestDiagnostic={() => scrollToSection('contacto')}
      />

      {activeScreen === 'dictamen' ? (
        <DictamenNifView
          onBackHome={() => {
            setActiveScreen('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSendToContact={handleSendDiagnosticToContact}
        />
      ) : (
        <main className="flex-1">
          <HeroVideoSection
            onExploreServices={() => scrollToSection('especialidades')}
            onRequestDiagnostic={() => scrollToSection('contacto')}
          />
          <HeroSection
            onRequestDiagnostic={() => scrollToSection('contacto')}
            onExploreServices={() => scrollToSection('especialidades')}
            onOpenDictamenScreen={handleOpenDictamen}
          />
          <PillarsSection
            activePracticeId={activePracticeId}
            onChangePracticeId={setActivePracticeId}
            onOpenPillarModal={(pillar) => setSelectedPillar(pillar)}
            onRequestDiagnosticForArea={handleRequestConsultationForArea}
          />
          <MetricsBand />
          <MethodologySection />
          <ContactSection
            prefill={contactPrefill}
            onOpenNdaModal={() => setLegalModal('nda')}
            onOpenPrivacyModal={() => setLegalModal('privacy')}
          />
        </main>
      )}

      <Footer
        onNavigateSection={scrollToSection}
        onSelectPillar={handleSelectPillarFromFooter}
        onOpenDictamen={handleOpenDictamen}
        onOpenLegalModal={(type) => setLegalModal(type)}
      />

      <PracticeModal
        pillar={selectedPillar}
        legalModal={legalModal}
        onClose={() => {
          setSelectedPillar(null);
          setLegalModal(null);
        }}
        onRequestConsultation={handleRequestConsultationForArea}
      />
    </div>
  );
}
