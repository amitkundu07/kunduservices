
import React, { useEffect, useRef } from 'react';

interface HeroProps {
  darkMode: boolean;
}

const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      });
    }, { threshold: 0.1 });

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }
  }, []);

  return (
    <section className="min-h-[90vh] flex items-center px-8 max-w-7xl mx-auto py-20 overflow-hidden">
      <div 
        ref={heroRef}
        className="flex flex-col md:flex-row items-center gap-16 transition-all duration-1000 opacity-0 translate-y-20"
      >
        <div className="flex-1 order-2 md:order-1 text-center md:text-left">
          <span className="inline-block px-4 py-1 rounded-full text-xs font-bold tracking-widest text-cyan-400 border border-cyan-400/20 mb-6 uppercase">
            Directed by Amit Kundu
          </span>
          <h1 className="text-5xl lg:text-8xl font-black leading-none mb-8">
            Business Solutions <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
              For a Modern Era.
            </span>
          </h1>
          <p className={`text-lg md:text-xl leading-relaxed max-w-2xl mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Amit Kundu leads a multi-disciplinary conglomerate specializing in infrastructure development, digital marketing, and elite hospitality services. We build digital and physical legacies for 2026.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-white rounded-2xl font-bold transition-all transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/30 flex items-center justify-center gap-2"
            >
              <i className="fas fa-handshake"></i>
              Connect With the Director
            </a>
            <a 
              href="#services" 
              className={`px-8 py-4 rounded-2xl font-bold transition-all border flex items-center justify-center gap-2 ${
                darkMode ? 'border-white/10 hover:bg-white/5 text-white' : 'border-gray-200 hover:bg-gray-50 text-gray-900'
              }`}
            >
              View Our Services
            </a>
          </div>
        </div>

        <div className="flex-1 order-1 md:order-2 flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-[40px] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className={`relative w-72 h-96 lg:w-[400px] lg:h-[530px] rounded-[40px] overflow-hidden border-2 transition-transform duration-500 group-hover:scale-[1.02] ${
              darkMode ? 'border-white/10 bg-gray-900' : 'border-gray-200 bg-white'
            }`}>
              <img 
                src="https://lh3.googleusercontent.com/d/17PELyzTnaZbosH8lFz826fSz9X-h_Kjj" 
                alt="Amit Kundu" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
