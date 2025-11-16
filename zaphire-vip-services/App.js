import React, { useState, useEffect } from 'react';
import { translations } from './constants.js';
import IntroOverlay from './components/IntroOverlay.js';
import Header from './components/Header.js';
import HeroPanel from './components/HeroPanel.js';
import FormPanel from './components/FormPanel.js';
import ServicesModal from './components/ServicesModal.js';
import Footer from './components/Footer.js';

const App = () => {
  const [isIntroFading, setIsIntroFading] = useState(false);
  const [isIntroHidden, setIsIntroHidden] = useState(false);
  const [lang, setLang] = useState('en');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedServiceIndices, setSelectedServiceIndices] = useState(new Set());
  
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

  const handleServicesConfirm = (indices) => {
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

  return React.createElement(React.Fragment, null,
    !isIntroHidden && React.createElement(IntroOverlay, { isFading: isIntroFading }),
    
    React.createElement('div', { className: `transition-opacity duration-500 ${isIntroFading ? 'opacity-100' : 'opacity-0'}` },
      React.createElement(Header, { lang: lang, setLang: setLang, t: t }),

      React.createElement('main', { className: "px-4 sm:px-6 py-8 mx-auto max-w-7xl" },
        React.createElement('div', { className: "grid grid-cols-1 lg:grid-cols-2 lg:gap-8 gap-y-8" },
          React.createElement(HeroPanel, { t: t }),
          React.createElement(FormPanel, { 
            t: t, 
            lang: lang,
            openServicesModal: () => setIsModalOpen(true),
            selectedServiceNames: selectedServiceNames,
            onFormSubmit: resetSelections
          })
        )
      ),
      
      React.createElement(Footer, { t: t })
    ),

    isModalOpen && React.createElement(ServicesModal, {
      t: t,
      initialSelection: selectedServiceIndices,
      onConfirm: handleServicesConfirm,
      onClose: () => setIsModalOpen(false)
    })
  );
};

export default App;
