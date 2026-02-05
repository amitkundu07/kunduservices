
import React, { useEffect, useRef } from 'react';
import { SERVICES } from '../constants.tsx';

interface ServicesGridProps {
  darkMode: boolean;
}

const ServicesGrid: React.FC<ServicesGridProps> = ({ darkMode }) => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      });
    }, { threshold: 0.1 });

    const cards = gridRef.current?.querySelectorAll('.service-card');
    cards?.forEach(card => observer.observe(card));
  }, []);

  return (
    <section id="services" className="px-8 max-w-7xl mx-auto py-32" ref={gridRef}>
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-black mb-6">Omni-Channel Expertise</h2>
        <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          From massive infrastructure projects to laser-targeted digital campaigns, we dominate across multiple sectors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, idx) => (
          <div 
            key={idx}
            className={`service-card p-10 rounded-[35px] border transition-all duration-700 opacity-0 translate-y-12 hover:-translate-y-4 group flex flex-col items-start ${
              darkMode 
                ? 'bg-white/5 border-white/10 hover:border-cyan-400/50' 
                : 'bg-white border-gray-200 hover:border-cyan-500 hover:shadow-2xl shadow-gray-200'
            }`}
          >
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-3xl text-white mb-8 group-hover:scale-110 transition-transform`}>
              <i className={service.icon}></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
            <p className={`leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesGrid;
