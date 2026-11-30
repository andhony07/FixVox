import React, { useState, useEffect } from 'react';
import { NavSection, RepairRecord } from './types';
import { isSpeechRecognitionSupported } from './services/speech';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { RepairDetailModal } from './components/RepairDetailModal';

// Pages
import { HomePage } from './pages/HomePage';
import { VoiceAssistantPage } from './pages/VoiceAssistantPage';
import { ExploreRepairsPage } from './pages/ExploreRepairsPage';
import { ContributeRepairPage } from './pages/ContributeRepairPage';
import { MyContributionsPage } from './pages/MyContributionsPage';
import { SearchHistoryPage } from './pages/SearchHistoryPage';

const AppContent: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<NavSection>('home');
  const { language, setLanguage } = useLanguage();
  const [selectedRepair, setSelectedRepair] = useState<RepairRecord | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeQuery, setActiveQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isMicAvailable, setIsMicAvailable] = useState<boolean>(false);

  useEffect(() => {
    setIsMicAvailable(isSpeechRecognitionSupported());
  }, []);

  const handleNavigate = (section: NavSection, param?: string) => {
    setCurrentSection(section);
    if (section === 'voice' && param) {
      setActiveQuery(param);
    } else if (section === 'explore' && param) {
      setActiveCategory(param);
    } else {
      setActiveQuery('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewRepair = (repair: RepairRecord) => {
    setSelectedRepair(repair);
  };

  const handleCloseModal = () => {
    setSelectedRepair(null);
  };

  const handleContributionSuccess = (created: RepairRecord) => {
    setSelectedRepair(created);
    setCurrentSection('explore');
  };

  const handleRepeatSearch = (query: string) => {
    setActiveQuery(query);
    setCurrentSection('voice');
  };

  return (
    <div className="app-container">
      <Sidebar
        currentSection={currentSection}
        onSelectSection={(sec) => handleNavigate(sec)}
        mobileMenuOpen={mobileMenuOpen}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onNavigateHome={() => handleNavigate('home')}
      />

      <div className="main-content">
        <Header
          currentSection={currentSection}
          language={language}
          onLanguageChange={setLanguage}
          isMicAvailable={isMicAvailable}
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
          onNavigateHome={() => handleNavigate('home')}
        />

        <main className="flex-1">
          {currentSection === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onViewRepair={handleViewRepair}
            />
          )}

          {currentSection === 'voice' && (
            <VoiceAssistantPage
              initialQuery={activeQuery}
              onViewRepair={handleViewRepair}
              onNavigateContribute={() => handleNavigate('contribute')}
            />
          )}

          {currentSection === 'explore' && (
            <ExploreRepairsPage
              initialCategory={activeCategory}
              onViewRepair={handleViewRepair}
              onNavigateContribute={() => handleNavigate('contribute')}
            />
          )}

          {currentSection === 'contribute' && (
            <ContributeRepairPage
              onSuccessNavigate={handleContributionSuccess}
            />
          )}

          {currentSection === 'contributions' && (
            <MyContributionsPage
              onViewRepair={handleViewRepair}
              onNavigateContribute={() => handleNavigate('contribute')}
            />
          )}

          {currentSection === 'history' && (
            <SearchHistoryPage
              onRepeatSearch={handleRepeatSearch}
            />
          )}
        </main>
      </div>

      <RepairDetailModal
        repair={selectedRepair}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};
