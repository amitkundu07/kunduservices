
import React from 'react';

const IntroAnimation: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-[#050505] z-[9999] flex items-center justify-center overflow-hidden">
      <div className="flex flex-col items-center">
        <div className="mb-12 animate-intro-logo relative">
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-cyan-500/30 blur-[100px] rounded-full"></div>
          
          {/* High-visibility Glass Container */}
          <div className="relative w-40 h-40 md:w-56 md:h-56 p-6 rounded-[50px] bg-gradient-to-br from-white/20 to-transparent backdrop-blur-2xl border border-white/30 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
            {/* Subtle white radial for logo popping */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent)] pointer-events-none"></div>
            <img 
              src="https://lh3.googleusercontent.com/d/1_kjwvqf6JaWIewwhTKzQhk6-JoaZZ9ew" 
              alt="Kundu Logo" 
              className="w-full h-full object-contain relative z-10"
            />
          </div>
        </div>
        
        <div className="flex space-x-3">
          {Array.from("KUNDU SERVICES").map((char, i) => (
            <span 
              key={i} 
              className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 transform translate-y-6"
              style={{
                animation: `reveal-char 1.5s cubic-bezier(0.7, 0, 0.3, 1) forwards`,
                animationDelay: `${0.1 * i}s`,
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>
        
        <div className="mt-8 opacity-0 animate-fade-in-delayed">
          <p className="text-white/40 tracking-[0.5em] text-[12px] font-bold uppercase">A Legacy Directed by Amit Kundu</p>
        </div>
      </div>
      
      <style>{`
        @keyframes reveal-char {
          0% { opacity: 0; transform: translateY(30px) scale(0.7); filter: blur(15px); }
          100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0px); }
        }
        @keyframes intro-logo {
          0% { transform: scale(0.3) rotate(-10deg); opacity: 0; filter: blur(30px); }
          50% { transform: scale(1.1) rotate(0deg); opacity: 1; filter: blur(0px); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fade-in-delayed {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-intro-logo {
          animation: intro-logo 2.5s cubic-bezier(0.7, 0, 0.3, 1) forwards;
        }
        .animate-fade-in-delayed {
          animation: fade-in-delayed 1.2s ease 2s forwards;
        }
      `}</style>
    </div>
  );
};

export default IntroAnimation;
