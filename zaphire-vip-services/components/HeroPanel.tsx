import React, { useState } from 'react';
import { TranslationData, Service } from '../types';
import ServicePreview from './ServicePreview';

interface HeroPanelProps {
  t: TranslationData;
}

const HeroPanel: React.FC<HeroPanelProps> = ({ t }) => {
  const [activeService, setActiveService] = useState<Service | null>(null);

  const handleChipClick = (service: Service) => {
    setActiveService(service);
  };

  const handleClosePreview = () => {
    setActiveService(null);
  };

  return (
    <div className="p-6 bg-white border-2 sm:p-8 rounded-2xl border-gold shadow-custom-panel">
      <h2 className="text-sm font-normal tracking-wider uppercase text-gold-dark">{t.welcomeKicker}</h2>
      <h1 className="font-serif text-3xl font-bold sm:text-4xl leading-tight mt-1 mb-4 bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent">
        {t.heroTitle}
      </h1>
      <p 
        className="mb-8 text-base leading-relaxed text-text-dark"
        dangerouslySetInnerHTML={{ __html: t.heroDescription }}
      />
      
      <div className="flex flex-wrap gap-3 mb-8">
        {t.services.map((service, index) => (
          <div 
            key={index}
            onClick={() => handleChipClick(service)}
            className={`px-4 py-2 bg-champagne-pink border border-gold rounded-full text-sm text-text-dark cursor-pointer transition-all duration-200 hover:bg-blush hover:-translate-y-0.5 hover:shadow-sm ${activeService?.name === service.name ? 'bg-gradient-to-r from-gold to-gold-dark !text-white -translate-y-0.5 shadow-custom-sm' : ''}`}
          >
            {service.name}
          </div>
        ))}
      </div>

      <ServicePreview service={activeService} onClose={handleClosePreview} />
      
    </div>
  );
};

export default HeroPanel;