import React from 'react';
import { Compass } from 'lucide-react';

interface SplashProps {
  onGetStarted: () => void;
}

export const Splash: React.FC<SplashProps> = ({ onGetStarted }) => {
  return (
    <div className="relative w-screen h-screen overflow-hidden flex items-center justify-center bg-black select-none">
      {/* Background cinematic looping video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-60 scale-105 animate-[zoom-slow_20s_infinite_alternate]"
        style={{ filter: 'brightness(0.7) contrast(1.15) blur(1px)' }}
      >
        <source 
          src="https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4" 
          type="video/mp4" 
        />
        {/* Backup loop if CDN video fails */}
        <source 
          src="https://assets.mixkit.co/videos/preview/mixkit-foggy-pine-forest-in-a-valley-42007-large.mp4" 
          type="video/mp4" 
        />
      </video>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-[2]"></div>
      
      {/* Content Center */}
      <div className="relative z-10 text-center text-white px-6 max-w-3xl flex flex-col items-center gap-6 animate-fadeInUp">
        <span className="font-header text-sm sm:text-base font-semibold tracking-[0.3em] text-accent-gold uppercase">
          The Scotland of India
        </span>
        
        <h1 className="font-header text-6xl sm:text-8xl font-black tracking-[0.15em] text-glow select-text">
          KODAG
        </h1>
        
        <p className="font-header text-xl sm:text-2xl font-light italic max-w-xl opacity-90 leading-relaxed">
          "Escape the Chaos and Lose Yourself in the Mist."
        </p>

        <span className="text-xs sm:text-sm tracking-[0.1em] text-neutral-300 font-light max-w-md uppercase">
          Travel Smarter, Explore Better.
        </span>

        {/* Premium Get Started Button */}
        <button
          onClick={onGetStarted}
          className="mt-8 group relative inline-flex items-center gap-3 bg-[#1c3f24] hover:bg-[#122a18] text-white px-8 py-4.5 rounded-full font-header font-semibold tracking-wider text-sm shadow-[0_0_20px_rgba(62,209,117,0.3)] hover:shadow-[0_0_35px_rgba(62,209,117,0.5)] border border-white/10 transition-all duration-500 transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          {/* Shiny light swipe sweep effect */}
          <span className="absolute inset-0 w-full h-full rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
          
          <Compass className="w-5 h-5 animate-spin-slow group-hover:text-accent-gold" />
          GET STARTED
        </button>
      </div>

      {/* Inject custom animations */}
      <style>{`
        @keyframes zoom-slow {
          0% { transform: scale(1.02); }
          100% { transform: scale(1.1); }
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
