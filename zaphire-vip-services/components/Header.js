import React, { useState, useEffect, useRef } from 'react';
import { logoUrl } from '../constants.js';

const Header = ({ lang, setLang, t }) => {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLangChange = (selectedLang) => {
    setLang(selectedLang);
    setIsLangMenuOpen(false);
  };

  return React.createElement('header', { className: "sticky top-0 z-50 grid items-center grid-cols-[1fr_auto] gap-4 px-4 py-3 border-b-2 sm:px-6 border-gold bg-champagne-light/95 backdrop-blur-md" },
    React.createElement('div', { className: "flex items-center gap-3 min-w-0" },
      React.createElement('div', { 
        className: "w-12 h-12 rounded-lg bg-cover bg-center shadow-md flex-shrink-0 border border-gold",
        style: { backgroundImage: `url('${logoUrl}')` }
      }),
      React.createElement('div', { className: "flex-1 min-w-0" },
        React.createElement('h1', { className: "font-serif text-lg font-bold truncate sm:text-xl bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent" },
          "Zaphire VIP Services"
        ),
        React.createElement('p', { className: "text-xs text-text-medium" }, t.subtitle)
      )
    ),
    React.createElement('div', { ref: langMenuRef, className: "relative" },
      React.createElement('button', { 
        onClick: () => setIsLangMenuOpen(!isLangMenuOpen),
        className: "px-3 py-2 text-sm font-semibold border rounded-lg border-gold text-text-dark bg-white/70 hover:bg-champagne-pink focus:outline-none focus:ring-2 focus:ring-gold"
      },
        t.languageSelector,
        React.createElement('span', { className: "ml-2 uppercase" }, lang)
      ),
      isLangMenuOpen && React.createElement('div', { className: "absolute right-0 w-32 mt-2 origin-top-right bg-white border rounded-md shadow-lg border-gold" },
        React.createElement('div', { className: "py-1" },
          React.createElement('button', {
            onClick: () => handleLangChange('en'),
            className: `block w-full px-4 py-2 text-sm text-left text-text-dark hover:bg-champagne-pink ${lang === 'en' ? 'font-bold' : ''}`
          },
            "English (EN)"
          ),
          React.createElement('button', {
            onClick: () => handleLangChange('es'),
            className: `block w-full px-4 py-2 text-sm text-left text-text-dark hover:bg-champagne-pink ${lang === 'es' ? 'font-bold' : ''}`
          },
            "Español (ES)"
          )
        )
      )
    )
  );
};

export default Header;
