import { useState } from 'react';
import { AuthProvider } from './components/AuthContext';
import { ThemeProvider } from './components/ThemeContext';
import { LanguageProvider } from './components/LanguageContext';
import { Navigation } from './components/Navigation';
import { VerificationBanner } from './components/VerificationBanner';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { TemplesDashboard } from './components/TemplesDashboard';
import { TempleDetailPage } from './components/TempleDetailPage';
import { HiddenGemsDashboard } from './components/HiddenGemsDashboard';
import { HiddenGemDetail } from './components/HiddenGemDetail';
import { Explorer3D } from './components/Explorer3D';
import { TripPlanner } from './components/TripPlanner';
import { HumorousHistory } from './components/HumorousHistory';
import { ArtisanMarketplace } from './components/ArtisanMarketplace';
import { VRAppSection } from './components/VRAppSection';
import { PremiumSection } from './components/PremiumSection';
import { SchoolCollabs } from './components/SchoolCollabs';
import { Footer } from './components/Footer';
import { ChatBot } from './components/ChatBot';
import { Toaster } from './components/ui/sonner';
import { Temple } from './components/templeData';
import { HiddenGem } from './components/hiddenGemsData';

export default function App() {
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null);
  const [selectedHiddenGem, setSelectedHiddenGem] = useState<HiddenGem | null>(null);

  const handleTempleSelect = (temple: Temple) => {
    setSelectedTemple(temple);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHiddenGemSelect = (location: HiddenGem) => {
    setSelectedHiddenGem(location);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToDashboard = () => {
    setSelectedTemple(null);
    // Scroll to temples section
    setTimeout(() => {
      const templesSection = document.getElementById('temples');
      if (templesSection) {
        templesSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleBackToHiddenGems = () => {
    setSelectedHiddenGem(null);
    // Scroll to hidden gems section
    setTimeout(() => {
      const hiddenGemsSection = document.getElementById('hidden-gems');
      if (hiddenGemsSection) {
        hiddenGemsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <div className="min-h-screen bg-background">
            {selectedTemple ? (
              <>
                <TempleDetailPage temple={selectedTemple} onBack={handleBackToDashboard} />
                <Footer />
              </>
            ) : selectedHiddenGem ? (
              <>
                <HiddenGemDetail location={selectedHiddenGem} onBack={handleBackToHiddenGems} />
                <Footer />
              </>
            ) : (
              <>
                <Navigation />
                <VerificationBanner />
                <main>
                  <Hero />
                  <TemplesDashboard onTempleSelect={handleTempleSelect} />
                  <HiddenGemsDashboard onLocationSelect={handleHiddenGemSelect} />
                  <Explorer3D />
                  <TripPlanner />
                  <HumorousHistory />
                  <ArtisanMarketplace />
                  <VRAppSection />
                  <PremiumSection />
                  <SchoolCollabs />
                  <AboutSection />
                </main>
                <Footer />
              </>
            )}
            <ChatBot />
            <Toaster />
          </div>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}