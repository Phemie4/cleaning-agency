import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar, type PageId } from './components/Navbar';
import { QuotationCalculator } from './components/QuotationCalculator';
import type { TeamSpecialist } from './data/agencyContent';
import type { ServiceTierId } from './lib/quotation';

const VALID_PAGES: PageId[] = ['home', 'expertise', 'booking', 'about', 'blog', 'contact'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [selectedTier, setSelectedTier] = useState<ServiceTierId>('standard');
  const [selectedSpecialistId, setSelectedSpecialistId] = useState<string | null>(
    'elena-rostova'
  );
  const [preferredSpecialistName, setPreferredSpecialistName] = useState<string | null>(
    null
  );

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectSpecialist = (specialist: TeamSpecialist) => {
    setSelectedSpecialistId(specialist.id);
    setPreferredSpecialistName(specialist.name);
  };

  const handleBookWithSpecialist = (
    tier: ServiceTierId,
    specialistName?: string
  ) => {
    setSelectedTier(tier);
    if (specialistName) {
      setPreferredSpecialistName(specialistName);
    }
    navigateTo('booking');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F0EB] text-[#111111]">
      <Navbar activePage={activePage} onNavigate={navigateTo} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HeroSection onNavigateBooking={() => navigateTo('booking')} />
        )}

        {activePage === 'expertise' && (
          <ExpertiseSection
            selectedSpecialistId={selectedSpecialistId}
            onSelectSpecialist={handleSelectSpecialist}
            onQuoteWithSpecialist={handleBookWithSpecialist}
          />
        )}

        {activePage === 'booking' && (
          <QuotationCalculator
            selectedTier={selectedTier}
            onTierChange={setSelectedTier}
            preferredSpecialist={preferredSpecialistName}
            onClearSpecialist={() => setPreferredSpecialistName(null)}
          />
        )}

        {activePage === 'about' && <AboutSection />}

        {activePage === 'blog' && (
          <BlogSection onNavigateBooking={() => navigateTo('booking')} />
        )}

        {activePage === 'contact' && <ContactSection />}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
