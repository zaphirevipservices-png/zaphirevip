import React from 'react';

const Footer = ({ t }) => {
  return React.createElement('footer', { className: "px-6 py-8 mt-16 text-xs text-center border-t-2 bg-white/70 border-gold text-text-medium" },
    React.createElement('p', null, t.footerText)
  );
};

export default Footer;
