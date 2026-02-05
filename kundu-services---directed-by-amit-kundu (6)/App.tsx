
import React, { useState, useEffect } from 'react';
import IntroAnimation from './components/IntroAnimation.tsx';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import ServicesGrid from './components/ServicesGrid.tsx';
import ContactSection from './components/ContactSection.tsx';
import WhatsAppButton from './components/WhatsAppButton.tsx';
import ChatBot from './components/ChatBot.tsx';

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Reduced time for better preview feedback
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 2500); 

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    if (darkMode) {
      document.body.classList.replace('bg-[#050505]', 'bg-[#f5f7fa]');
      document.body.classList.replace('text-white', 'text-gray-900');
    } else {
      document.body.classList.replace('bg-[#f5f7fa]', 'bg-[#050505]');
      document.body.classList.replace('text-gray-900', 'text-white');
    }
  };

  if (showIntro) {
    return <IntroAnimation />;
  }

  return (
    <div className={`min-h-screen transition-colors duration-700 ${darkMode ? 'bg-[#050505] text-white' : 'bg-[#f5f7fa] text-gray-900'}`}>
      <div 
        className="fixed pointer-events-none transition-opacity duration-500 z-0 rounded-full blur-[120px]"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          width: '500px',
          height: '500px',
          background: darkMode 
            ? 'radial-gradient(circle, rgba(0, 242, 254, 0.12) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(0, 114, 255, 0.08) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
      
      <div className="animate-fade-in">
        <main className="relative z-10 pt-20">
          <Hero darkMode={darkMode} />
          <ServicesGrid darkMode={darkMode} />
          <ContactSection darkMode={darkMode} />
        </main>

        <footer className="text-center py-12 opacity-50 text-sm border-t border-white/5 mt-20 relative z-10">
          <p className="tracking-widest uppercase text-[10px] font-bold">
            &copy; 2026 Kundu Services. A Legacy Directed by Amit Kundu.
          </p>
        </footer>
      </div>

      <WhatsAppButton />
      <ChatBot darkMode={darkMode} />
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
