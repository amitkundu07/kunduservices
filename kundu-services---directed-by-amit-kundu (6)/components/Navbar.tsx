
import React from 'react';

interface NavbarProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleTheme }) => {
  return (
    <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b transition-all duration-500 ${
      darkMode ? 'bg-[#050505]/80 border-white/10' : 'bg-white/80 border-gray-200 shadow-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center">
          {/* Official Logo with Glass/White Gradient Container */}
          <div className="relative group">
            <div className={`w-14 h-14 p-1 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-xl overflow-hidden ${
              darkMode 
                ? 'bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/20' 
                : 'bg-gradient-to-br from-white to-gray-100/50 backdrop-blur-md border border-white'
            }`}>
              {/* Internal white sheen for better visibility of logo on dark bg */}
              <div className="absolute inset-0 bg-white/10 pointer-events-none"></div>
              <img 
                src="https://lh3.googleusercontent.com/d/1_kjwvqf6JaWIewwhTKzQhk6-JoaZZ9ew" 
                alt="Logo" 
                className="w-full h-full object-contain relative z-10"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-8">
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="hover:text-cyan-400 transition-colors font-bold tracking-wider text-sm uppercase">Services</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors font-bold tracking-wider text-sm uppercase">Contact</a>
          </div>
          
          <button 
            onClick={toggleTheme}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all transform active:scale-90 ${
              darkMode ? 'bg-white/5 border border-white/10 hover:bg-white/10 text-yellow-400 shadow-lg shadow-yellow-400/10' : 'bg-gray-100 border border-gray-200 hover:bg-gray-200 text-blue-600 shadow-md'
            }`}
          >
            <i className={`fas ${darkMode ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
