import React from 'react';
import { serviceImageUrls, logoUrl } from '../constants.js';

const IntroOverlay = ({ isFading }) => {
  const carouselImages = [...serviceImageUrls, ...serviceImageUrls]; // Duplicate for seamless loop

  return React.createElement('div', { className: `fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-b from-champagne-light to-blush transition-opacity duration-1000 ease-out ${isFading ? 'opacity-0' : 'opacity-100'}` },
    React.createElement('div', { className: "text-center relative z-[10000]" },
      React.createElement('div', { 
        className: "w-32 h-32 mx-auto mb-8 rounded-[20px] bg-cover bg-center shadow-custom border-2 border-gold animate-logoAppear", 
        style: { backgroundImage: `url('${logoUrl}')` }
      }),
      React.createElement('h1', { className: "font-serif text-4xl md:text-5xl font-bold bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent mb-4 animate-titleAppear" },
        "Zaphire VIP Services"
      ),
      React.createElement('p', { className: "text-lg text-text-medium animate-subtitleAppear" },
        "Welcome · Personalized Experiences"
      )
    ),
    React.createElement('div', { className: "fixed bottom-0 left-0 w-full h-[200px] overflow-hidden z-[9998] animate-carouselAppear [mask-image:linear-gradient(90deg,transparent_0%,black_10%,black_90%,transparent_100%)]" },
      React.createElement('div', { className: "flex animate-scrollInfinite" },
        carouselImages.map((src, index) => 
          React.createElement('img', { 
            key: index,
            src: src, 
            alt: "", 
            className: "w-[200px] h-[180px] object-cover rounded-xl mr-5 shadow-custom flex-shrink-0 border-2 border-gold bg-champagne-pink"
          })
        )
      )
    )
  );
};

export default IntroOverlay;
