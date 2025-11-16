import React from 'react';
import { TranslationData } from '../types';

interface FooterProps {
  t: TranslationData;
}

const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="px-6 py-8 mt-16 text-xs text-center border-t-2 bg-white/70 border-gold text-text-medium">
      <p>{t.footerText}</p>
    </footer>
  );
};

export default Footer;
