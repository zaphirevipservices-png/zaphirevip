import React from 'react';

const ServicePreview = ({ service, onClose }) => {
  if (!service) {
    return null;
  }

  return React.createElement('div', { className: "relative grid items-center grid-cols-1 gap-6 p-6 mt-8 border rounded-xl animate-slideDown bg-champagne-light border-gold sm:grid-cols-[250px_1fr] sm:gap-8" },
    React.createElement('button', { 
      onClick: onClose,
      'aria-label': "Close preview",
      className: "absolute top-4 right-4 z-10 flex items-center justify-center w-8 h-8 text-xl transition-transform duration-200 bg-white border rounded-full border-gold text-gold-dark hover:bg-champagne-pink hover:scale-110"
    },
      "×"
    ),
    React.createElement('div', { className: "w-full h-52 sm:h-64 overflow-hidden border-2 rounded-lg border-gold shadow-custom-sm" },
      React.createElement('img', { src: service.image, alt: service.name, className: "object-cover w-full h-full" })
    ),
    React.createElement('div', null,
      React.createElement('h3', { className: "font-serif text-2xl font-semibold bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent mb-4" },
        service.name
      ),
      React.createElement('p', { className: "text-base leading-relaxed whitespace-pre-line text-text-medium" },
        service.desc
      )
    )
  );
};

export default ServicePreview;
