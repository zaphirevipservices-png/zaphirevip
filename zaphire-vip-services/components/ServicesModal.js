import React, { useState } from 'react';

const ServiceCard = ({ service, isSelected, onToggle }) => (
  React.createElement('div', {
    onClick: onToggle,
    className: `bg-champagne-light border border-gold rounded-xl overflow-hidden transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-custom hover:scale-[1.03] ${isSelected ? 'border-gold-dark bg-blush shadow-custom ring-2 ring-gold-dark' : ''}`
  },
    React.createElement('div', { className: "w-full h-40 overflow-hidden" },
      React.createElement('img', { src: service.image, alt: service.name, className: "object-cover w-full h-full" })
    ),
    React.createElement('div', { className: "p-6" },
      React.createElement('h4', { className: "text-lg font-semibold text-text-dark mb-2" }, service.name),
      React.createElement('p', { className: "text-sm leading-relaxed whitespace-pre-line text-text-medium" }, service.desc)
    )
  )
);

const ServicesModal = ({ t, initialSelection, onConfirm, onClose }) => {
  const [tempSelection, setTempSelection] = useState(new Set(initialSelection));

  const handleToggle = (index) => {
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

  return React.createElement('div', { className: "fixed inset-0 z-[1000] flex items-start justify-center p-4 overflow-y-auto bg-black/50 backdrop-blur-md" },
    React.createElement('div', { className: "w-full max-w-4xl max-h-[90vh] flex flex-col my-auto bg-white border-2 border-gold rounded-2xl shadow-custom-modal overflow-hidden" },
      React.createElement('div', { className: "flex items-center justify-between p-6 border-b border-gold" },
        React.createElement('h3', { className: "font-serif text-2xl font-bold text-text-dark" }, t.modalTitle),
        React.createElement('button', { onClick: onClose, 'aria-label': "Close services", className: "flex items-center justify-center w-10 h-10 text-2xl transition-colors duration-200 border rounded-full border-gold text-gold-dark hover:bg-champagne-pink" },
          "×"
        )
      ),
      React.createElement('div', { className: "flex-1 p-6 overflow-y-auto" },
        React.createElement('div', { className: "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" },
          t.services.map((service, index) => 
            React.createElement(ServiceCard, {
              key: index,
              service: service,
              isSelected: tempSelection.has(index),
              onToggle: () => handleToggle(index)
            })
          )
        )
      ),
      React.createElement('div', { className: "p-6 border-t border-gold" },
        React.createElement('div', { className: "p-4 mb-4 text-sm italic text-center rounded-lg bg-champagne-pink text-text-medium" },
          t.modalFooterText
        ),
        React.createElement('div', { className: "flex flex-col-reverse gap-4 sm:flex-row sm:justify-end" },
          React.createElement('button', { onClick: onClose, className: "px-6 py-3 font-semibold transition-colors duration-200 bg-white border rounded-lg border-gold text-text-dark hover:bg-champagne-pink" },
            t.cancelModal
          ),
          React.createElement('button', { onClick: handleConfirm, className: "px-6 py-3 font-semibold text-white transition-shadow duration-200 border rounded-lg border-gold-dark bg-gradient-to-r from-gold to-gold-dark hover:shadow-md" },
            `${t.confirmService} (${tempSelection.size})`
          )
        )
      )
    )
  );
};

export default ServicesModal;
