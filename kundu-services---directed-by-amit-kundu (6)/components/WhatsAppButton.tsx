
import React from 'react';
import { WHATSAPP_NUMBER } from '../constants.tsx';

const WhatsAppButton: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <a 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 group"
      aria-label="Contact on WhatsApp"
    >
      <div className="absolute -inset-2 bg-green-500 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
      <div className="relative w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center text-3xl shadow-2xl transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
        <i className="fab fa-whatsapp"></i>
      </div>
      
      <span className="absolute right-20 top-1/2 -translate-y-1/2 bg-black/80 text-white px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">
        Chat with Amit Kundu
      </span>
    </a>
  );
};

export default WhatsAppButton;
