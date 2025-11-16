import React, { useState } from 'react';
import ServicePreview from './ServicePreview.js';

const HeroPanel = ({ t }) => {
  const [activeService, setActiveService] = useState(null);

  const handleChipClick = (service) => {
    setActiveService(service);
  };

  const handleClosePreview = () => {
    setActiveService(null);
  };

  return React.createElement('div', { className: "p-6 bg-white border-2 sm:p-8 rounded-2xl border-gold shadow-custom-panel" },
    React.createElement('h2', { className: "text-sm font-normal tracking-wider uppercase text-gold-dark" }, t.welcomeKicker),
    React.createElement('h1', { className: "font-serif text-3xl font-bold sm:text-4xl leading-tight mt-1 mb-4 bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent" },
      t.heroTitle
    ),
    React.createElement('p', { 
      className: "mb-8 text-base leading-relaxed text-text-dark",
      dangerouslySetInnerHTML: { __html: t.heroDescription }
    }),
    React.createElement('div', { className: "flex flex-wrap gap-3 mb-8" },
      t.services.map((service, index) => 
        React.createElement('div', { 
          key: index,
          onClick: () => handleChipClick(service),
          className: `px-4 py-2 bg-champagne-pink border border-gold rounded-full text-sm text-text-dark cursor-pointer transition-all duration-200 hover:bg-blush hover:-translate-y-0.5 hover:shadow-sm ${activeService?.name === service.name ? 'bg-gradient-to-r from-gold to-gold-dark !text-white -translate-y-0.5 shadow-custom-sm' : ''}`
        },
          service.name
        )
      )
    ),
    React.createElement(ServicePreview, { service: activeService, onClose: handleClosePreview })
  );
};

export default HeroPanel;
