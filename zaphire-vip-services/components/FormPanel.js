import React, { useState } from 'react';
import { WHATSAPP_NUMBER } from '../constants.js';

const FormPanel = ({ t, lang, openServicesModal, selectedServiceNames, onFormSubmit }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    date: '',
    time: '',
    message: '',
    privacy: false,
  });

  const handleInputChange = (e) => {
    const { id, value, type, checked } = e.target;
    const isCheckbox = type === 'checkbox';
    
    setFormState(prev => ({
      ...prev,
      [id]: isCheckbox ? checked : value,
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedServiceNames) {
      openServicesModal();
      return;
    }

    const { name, email, phone, address, city, date, time, message } = formState;

    const dateObj = new Date(`${date}T00:00:00`);
    const formattedDate = isNaN(dateObj.getTime())
      ? date
      : dateObj.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', {
          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        });

    let whatsappMessage = `*Nueva solicitud de servicio - Zaphire VIP*\n\n`;
    whatsappMessage += `*${t.labelName.replace(' *', '')}:* ${name}\n`;
    whatsappMessage += `*${t.labelEmail.replace(' *', '')}:* ${email}\n`;
    if (phone) whatsappMessage += `*${t.labelPhone}:* ${phone}\n`;
    whatsappMessage += `*${t.labelAddress.replace(' *', '')}:* ${address}\n`;
    whatsappMessage += `*${t.labelCity.replace(' *', '')}:* ${city}\n`;
    whatsappMessage += `*Servicio(s):* ${selectedServiceNames}\n`;
    whatsappMessage += `*${t.labelDate.replace(' *', '')}:* ${formattedDate}\n`;
    whatsappMessage += `*${t.labelTime.replace(' *', '')}:* ${time}\n`;
    if (message) whatsappMessage += `*${t.labelMessage}:* ${message}\n`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    setFormState({ name: '', email: '', phone: '', address: '', city: '', date: '', time: '', message: '', privacy: false });
    onFormSubmit();
  };

  const today = new Date().toISOString().split('T')[0];

  return React.createElement('div', { className: "p-6 bg-white border-2 sm:p-8 rounded-2xl border-gold shadow-custom-panel" },
    React.createElement('h3', { className: "text-sm font-normal tracking-wider uppercase text-gold-dark" }, t.formKicker),
    React.createElement('h4', { className: "font-serif text-2xl font-semibold mt-1 mb-6 text-text-dark" }, t.formTitle),
    React.createElement('form', { onSubmit: handleSubmit, className: "space-y-6" },
      React.createElement('div', null,
        React.createElement('label', { htmlFor: "serviceDisplay", className: "block mb-2 text-sm font-medium text-text-dark" }, t.labelService),
        React.createElement('div', { className: "flex flex-col gap-2 sm:flex-row" },
          React.createElement('input', { 
            type: "text", 
            id: "serviceDisplay", 
            value: selectedServiceNames,
            readOnly: true, 
            required: true,
            onClick: openServicesModal,
            placeholder: "Select a service...",
            className: `flex-1 w-full px-4 py-3 text-sm bg-white border rounded-lg cursor-pointer border-gold text-text-dark focus:outline-none focus:ring-2 focus:ring-gold-dark/50 focus:border-gold-dark ${selectedServiceNames ? 'bg-champagne-pink border-gold-dark' : ''}`
          }),
          React.createElement('button', { type: "button", onClick: openServicesModal, className: "px-5 py-3 text-sm font-medium text-white transition-transform duration-200 border-2 rounded-lg shadow-sm whitespace-nowrap bg-gradient-to-r from-gold to-gold-dark border-gold-dark hover:-translate-y-0.5 hover:shadow-md" },
            t.btnSelectService
          )
        )
      ),
      React.createElement('div', null,
        React.createElement('label', { htmlFor: "name", className: "block mb-2 text-sm font-medium text-text-dark" }, t.labelName),
        React.createElement('input', { type: "text", id: "name", required: true, value: formState.name, onChange: handleInputChange, className: "w-full px-4 py-3 text-sm bg-white border rounded-lg border-gold text-text-dark focus:outline-none focus:ring-2 focus:ring-gold-dark/50 focus:border-gold-dark" })
      ),
      React.createElement('div', null,
        React.createElement('label', { htmlFor: "email", className: "block mb-2 text-sm font-medium text-text-dark" }, t.labelEmail),
        React.createElement('input', { type: "email", id: "email", required: true, value: formState.email, onChange: handleInputChange, className: "w-full px-4 py-3 text-sm bg-white border rounded-lg border-gold text-text-dark focus:outline-none focus:ring-2 focus:ring-gold-dark/50 focus:border-gold-dark" })
      ),
      React.createElement('div', null,
        React.createElement('label', { htmlFor: "phone", className: "block mb-2 text-sm font-medium text-text-dark" }, t.labelPhone),
        React.createElement('input', { type: "tel", id: "phone", value: formState.phone, onChange: handleInputChange, className: "w-full px-4 py-3 text-sm bg-white border rounded-lg border-gold text-text-dark focus:outline-none focus:ring-2 focus:ring-gold-dark/50 focus:border-gold-dark" })
      ),
      React.createElement('div', { className: "grid grid-cols-1 gap-4 sm:grid-cols-2" },
        React.createElement('div', null,
          React.createElement('label', { htmlFor: "address", className: "block mb-2 text-sm font-medium text-text-dark" }, t.labelAddress),
          React.createElement('input', { type: "text", id: "address", required: true, value: formState.address, onChange: handleInputChange, className: "w-full px-4 py-3 text-sm bg-white border rounded-lg border-gold text-text-dark focus:outline-none focus:ring-2 focus:ring-gold-dark/50 focus:border-gold-dark" })
        ),
        React.createElement('div', null,
          React.createElement('label', { htmlFor: "city", className: "block mb-2 text-sm font-medium text-text-dark" }, t.labelCity),
          React.createElement('input', { type: "text", id: "city", required: true, value: formState.city, onChange: handleInputChange, className: "w-full px-4 py-3 text-sm bg-white border rounded-lg border-gold text-text-dark focus:outline-none focus:ring-2 focus:ring-gold-dark/50 focus:border-gold-dark" })
        )
      ),
      React.createElement('div', { className: "grid grid-cols-1 gap-4 sm:grid-cols-2" },
        React.createElement('div', null,
          React.createElement('label', { htmlFor: "date", className: "block mb-2 text-sm font-medium text-text-dark" }, t.labelDate),
          React.createElement('input', { type: "date", id: "date", required: true, value: formState.date, onChange: handleInputChange, min: today, className: "w-full px-4 py-3 text-sm bg-white border rounded-lg border-gold text-text-dark focus:outline-none focus:ring-2 focus:ring-gold-dark/50 focus:border-gold-dark" })
        ),
        React.createElement('div', null,
          React.createElement('label', { htmlFor: "time", className: "block mb-2 text-sm font-medium text-text-dark" }, t.labelTime),
          React.createElement('input', { type: "time", id: "time", required: true, value: formState.time, onChange: handleInputChange, className: "w-full px-4 py-3 text-sm bg-white border rounded-lg border-gold text-text-dark focus:outline-none focus:ring-2 focus:ring-gold-dark/50 focus:border-gold-dark" })
        )
      ),
      React.createElement('div', null,
        React.createElement('label', { htmlFor: "message", className: "block mb-2 text-sm font-medium text-text-dark" }, t.labelMessage),
        React.createElement('textarea', { id: "message", rows: 4, value: formState.message, onChange: handleInputChange, className: "w-full px-4 py-3 text-sm bg-white border rounded-lg resize-y border-gold text-text-dark focus:outline-none focus:ring-2 focus:ring-gold-dark/50 focus:border-gold-dark" })
      ),
      React.createElement('div', { className: "p-4 text-sm leading-normal rounded-lg bg-champagne-pink border border-gold text-text-dark" }, t.privacyNotice),
      React.createElement('div', { className: "flex items-start gap-3" },
        React.createElement('input', { type: "checkbox", id: "privacy", required: true, checked: formState.privacy, onChange: handleInputChange, className: "flex-shrink-0 w-5 h-5 mt-0.5 rounded accent-gold" }),
        React.createElement('label', { htmlFor: "privacy", className: "text-sm text-text-dark" }, t.labelPrivacy)
      ),
      React.createElement('div', { className: "p-4 text-sm leading-normal text-center rounded-lg bg-champagne-pink border border-gold text-text-dark" }, t.formFooterNote),
      React.createElement('button', { type: "submit", className: "w-full px-6 py-4 text-base font-semibold text-white transition-transform duration-200 border-2 rounded-lg shadow-custom-sm bg-gradient-to-r from-gold to-gold-dark border-gold-dark hover:-translate-y-0.5 hover:shadow-custom-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold" },
        t.submitBtn
      )
    )
  );
};

export default FormPanel;
