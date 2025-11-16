import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { translations } from './constants';
import IntroOverlay from './components/IntroOverlay';
import Header from './components/Header';
import HeroPanel from './components/HeroPanel';
import FormPanel from './components/FormPanel';
import ServicesModal from './components/ServicesModal';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isIntroFading, setIsIntroFading] = useState(false);
  const [isIntroHidden, setIsIntroHidden] = useState(false);
  const [lang, setLang] = useState<Language>('en');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedServiceIndices, setSelectedServiceIndices] = useState<Set<number>>(new Set());
  
  const t = translations[lang];

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsIntroFading(true);
    }, 7000);
    const hideTimer = setTimeout(() => {
      setIsIntroHidden(true);
    }, 8000); // 1s after fade starts

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const handleServicesConfirm = (indices: Set<number>) => {
    setSelectedServiceIndices(indices);
    setIsModalOpen(false);
  };
  
  const resetSelections = () => {
    setSelectedServiceIndices(new Set());
  }

  const selectedServiceNames = [...selectedServiceIndices]
    .map(i => t.services[i]?.name)
    .filter(Boolean)
    .join(', ');

  return (
    <>
      {!isIntroHidden && <IntroOverlay isFading={isIntroFading} />}
      
      <div className={`transition-opacity duration-500 ${isIntroFading ? 'opacity-100' : 'opacity-0'}`}>
        <Header lang={lang} setLang={setLang} t={t} />

        <main className="px-4 sm:px-6 py-8 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8 gap-y-8">
            <HeroPanel t={t} />
            <FormPanel 
              t={t} 
              lang={lang}
              openServicesModal={() => setIsModalOpen(true)}
              selectedServiceNames={selectedServiceNames}
              onFormSubmit={resetSelections}
            />
          </div>
        </main>
        
        <Footer t={t} />
      </div>

      {isModalOpen && (
        <ServicesModal
          t={t}
          initialSelection={selectedServiceIndices}
          onConfirm={handleServicesConfirm}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};

export default App;
