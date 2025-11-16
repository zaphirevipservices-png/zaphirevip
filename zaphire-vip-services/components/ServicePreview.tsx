import React from 'react';
import { Service } from '../types';

interface ServicePreviewProps {
  service: Service | null;
  onClose: () => void;
}

const ServicePreview: React.FC<ServicePreviewProps> = ({ service, onClose }) => {
  if (!service) {
    return null;
  }

  return (
    <div className="relative grid items-center grid-cols-1 gap-6 p-6 mt-8 border rounded-xl animate-slideDown bg-champagne-light border-gold sm:grid-cols-[250px_1fr] sm:gap-8">
      <button 
        onClick={onClose}
        aria-label="Close preview"
        className="absolute top-4 right-4 z-10 flex items-center justify-center w-8 h-8 text-xl transition-transform duration-200 bg-white border rounded-full border-gold text-gold-dark hover:bg-champagne-pink hover:scale-110"
      >
        &times;
      </button>
      <div className="w-full h-52 sm:h-64 overflow-hidden border-2 rounded-lg border-gold shadow-custom-sm">
        <img src={service.image} alt={service.name} className="object-cover w-full h-full" />
      </div>
      <div>
        <h3 className="font-serif text-2xl font-semibold bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent mb-4">
          {service.name}
        </h3>
        <p className="text-base leading-relaxed whitespace-pre-line text-text-medium">
          {service.desc}
        </p>
      </div>
    </div>
  );
};

export default ServicePreview;
