import React from 'react';

interface AtmosphereBackgroundProps {
  isPlaying: boolean;
}

export const AtmosphereBackground: React.FC<AtmosphereBackgroundProps> = ({ isPlaying }) => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 bg-neutral-950">
      {/* Dusk/Evening Sky Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950/80 to-amber-950/40 opacity-90" />

      {/* Warm Sunset Glow on Horizon */}
      <div className="absolute bottom-1/3 left-0 right-0 h-48 bg-gradient-to-t from-amber-600/15 via-rose-950/20 to-transparent blur-2xl" />

      {/* Subtle Starry Night Sky */}
      <div className="absolute top-0 left-0 right-0 h-1/2 opacity-30">
        <div className="absolute top-[10%] left-[15%] w-1 h-1 bg-white rounded-full animate-pulse" />
        <div className="absolute top-[20%] left-[45%] w-1.5 h-1.5 bg-amber-200 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[12%] left-[75%] w-1 h-1 bg-amber-100 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[30%] left-[88%] w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[25%] left-[30%] w-0.5 h-0.5 bg-white rounded-full" />
        <div className="absolute top-[8%] left-[60%] w-0.5 h-0.5 bg-amber-200 rounded-full" />
      </div>

      {/* Distant Hills / Tree Silhouettes */}
      <div className="absolute bottom-1/3 left-0 right-0 h-24 overflow-hidden opacity-40">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full text-slate-950 fill-current">
          <path d="M0 120 L0 80 Q 150 40 300 70 T 600 50 T 900 80 T 1200 60 L 1200 120 Z" />
        </svg>
      </div>

      {/* Electric Utility Poles Silhouettes (Highway Feeling) */}
      <div className="absolute bottom-[30%] left-0 right-0 h-32 opacity-20 flex justify-between px-8 max-w-5xl mx-auto">
        <div className="w-0.5 h-28 bg-neutral-100 relative">
          <div className="absolute top-2 -left-3 w-6 h-0.5 bg-neutral-100" />
          <div className="absolute top-6 -left-2 w-4 h-0.5 bg-neutral-100" />
        </div>
        <div className="w-0.5 h-28 bg-neutral-100 relative hidden sm:block">
          <div className="absolute top-2 -left-3 w-6 h-0.5 bg-neutral-100" />
          <div className="absolute top-6 -left-2 w-4 h-0.5 bg-neutral-100" />
        </div>
        <div className="w-0.5 h-28 bg-neutral-100 relative">
          <div className="absolute top-2 -left-3 w-6 h-0.5 bg-neutral-100" />
          <div className="absolute top-6 -left-2 w-4 h-0.5 bg-neutral-100" />
        </div>
      </div>

      {/* Highway Road Base */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-b from-neutral-900 via-neutral-950 to-black border-t border-amber-900/20">
        {/* Road Perspective Container */}
        <div className="relative w-full h-full flex justify-center items-center overflow-hidden">
          {/* Road Asphalt Texture */}
          <div className="absolute inset-0 bg-neutral-900/90" />

          {/* Perspective Road Lane Lines */}
          <div 
            className={`w-16 h-full flex flex-col justify-around items-center transition-opacity duration-500 ${
              isPlaying ? 'animate-road-move' : ''
            }`}
            style={{
              backgroundImage: 'linear-gradient(to bottom, transparent 0%, transparent 40%, rgba(251, 191, 36, 0.6) 40%, rgba(251, 191, 36, 0.6) 70%, transparent 70%)',
              backgroundSize: '100% 60px'
            }}
          />

          {/* Soft Road Edge Lights / Dust */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-neutral-950 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-neutral-950 to-transparent" />
        </div>
      </div>

      {/* Quiet Evening Fog / Road Haze */}
      <div className="absolute bottom-1/4 left-0 right-0 h-20 bg-gradient-to-t from-neutral-950/80 via-indigo-950/30 to-transparent blur-md" />
    </div>
  );
};
