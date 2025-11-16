import React, { useState } from 'react';
import { TranslationData, Service } from '../types';

interface ServicesModalProps {
  t: TranslationData;
  initialSelection: Set<number>;
  onConfirm: (selection: Set<number>) => void;
  onClose: () => void;
}

const ServiceCard: React.FC<{
  service: Service;
  isSelected: boolean;
  onToggle: () => void;
}> = ({ service, isSelected, onToggle }) => (
  <div 
    onClick={onToggle}
    className={`bg-champagne-light border border-gold rounded-xl overflow-hidden transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-custom hover:scale-[1.03] ${isSelected ? 'border-gold-dark bg-blush shadow-custom ring-2 ring-gold-dark' : ''}`}
  >
    <div className="w-full h-40 overflow-hidden">
      <img src={service.image} alt={service.name} className="object-cover w-full h-full" />
    </div>
    <div className="p-6">
      <h4 className="text-lg font-semibold text-text-dark mb-2">{service.name}</h4>
      <p className="text-sm leading-relaxed whitespace-pre-line text-text-medium">{service.desc}</p>
    </div>
  </div>
);

const ServicesModal: React.FC<ServicesModalProps> = ({ t, initialSelection, onConfirm, onClose }) => {
  const [tempSelection, setTempSelection] = useState<Set<number>>(new Set(initialSelection));

  const handleToggle = (index: number) => {
    const newSelection = new Set(tempSelection);
    if (newSelection.has(index)) {
      newSelection.delete(index);
    } else {
      newSelection.add(index);
    }
    setTempSelection(newSelection);
  };
  
  const handleConfirm = () => {
    onConfirm(tempSelection);
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-start justify-center p-4 overflow-y-auto bg-black/50 backdrop-blur-md">
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col my-auto bg-white border-2 border-gold rounded-2xl shadow-custom-modal overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gold">
          <h3 className="font-serif text-2xl font-bold text-text-dark">{t.modalTitle}</h3>
          <button onClick={onClose} aria-label="Close services" className="flex items-center justify-center w-10 h-10 text-2xl transition-colors duration-200 border rounded-full border-gold text-gold-dark hover:bg-champagne-pink">
            &times;
          </button>
        </div>
        
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.services.map((service, index) => (
              <ServiceCard 
                key={index}
                service={service}
                isSelected={tempSelection.has(index)}
                onToggle={() => handleToggle(index)}
              />
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-gold">
          <div className="p-4 mb-4 text-sm italic text-center rounded-lg bg-champagne-pink text-text-medium">
            {t.modalFooterText}
          </div>
          <div className="flex flex-col-reverse gap-4 sm:flex-row sm:justify-end">
            <button onClick={onClose} className="px-6 py-3 font-semibold transition-colors duration-200 bg-white border rounded-lg border-gold text-text-dark hover:bg-champagne-pink">
              {t.cancelModal}
            </button>
            <button onClick={handleConfirm} className="px-6 py-3 font-semibold text-white transition-shadow duration-200 border rounded-lg border-gold-dark bg-gradient-to-r from-gold to-gold-dark hover:shadow-md">
              {t.confirmService} ({tempSelection.size})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesModal;