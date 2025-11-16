import React, { useState, useEffect, useRef } from 'react';
import { Language, TranslationData } from '../types';
import { logoUrl } from '../constants';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationData;
}

const Header: React.FC<HeaderProps> = ({ lang, setLang, t }) => {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLangChange = (selectedLang: Language) => {
    setLang(selectedLang);
    setIsLangMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 grid items-center grid-cols-[1fr_auto] gap-4 px-4 py-3 border-b-2 sm:px-6 border-gold bg-champagne-light/95 backdrop-blur-md">
      <div className="flex items-center gap-3 min-w-0">
        <div 
          className="w-12 h-12 rounded-lg bg-cover bg-center shadow-md flex-shrink-0 border border-gold"
          style={{ backgroundImage: `url('${logoUrl}')` }}
        ></div>
        <div className="flex-1 min-w-0">
          <h1 className="font-serif text-lg font-bold truncate sm:text-xl bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent">
            Zaphire VIP Services
          </h1>
          <p className="text-xs text-text-medium">{t.subtitle}</p>
        </div>
      </div>
      
      <div ref={langMenuRef} className="relative">
        <button 
          onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
          className="px-3 py-2 text-sm font-semibold border rounded-lg border-gold text-text-dark bg-white/70 hover:bg-champagne-pink focus:outline-none focus:ring-2 focus:ring-gold"
        >
          {t.languageSelector}
          <span className="ml-2 uppercase">{lang}</span>
        </button>
        {isLangMenuOpen && (
          <div className="absolute right-0 w-32 mt-2 origin-top-right bg-white border rounded-md shadow-lg border-gold">
            <div className="py-1">
              <button
                onClick={() => handleLangChange('en')}
                className={`block w-full px-4 py-2 text-sm text-left text-text-dark hover:bg-champagne-pink ${lang === 'en' ? 'font-bold' : ''}`}
              >
                English (EN)
              </button>
              <button
                onClick={() => handleLangChange('es')}
                className={`block w-full px-4 py-2 text-sm text-left text-text-dark hover:bg-champagne-pink ${lang === 'es' ? 'font-bold' : ''}`}
              >
                Español (ES)
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;