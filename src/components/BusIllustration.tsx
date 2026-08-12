import React from 'react';
import { Volume2, Music } from 'lucide-react';

interface BusIllustrationProps {
  isPlaying: boolean;
  onHornClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const BusIllustration: React.FC<BusIllustrationProps> = ({ isPlaying, onHornClick }) => {
  return (
    <div className="relative w-full max-w-lg mx-auto flex flex-col items-center justify-center my-2 sm:my-6 px-4 select-none">
      {/* Bus Container with Suspension Animation */}
      <div className={`relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[320px] transition-transform duration-300 ${isPlaying ? 'animate-bus-bounce' : ''}`}>
        
        {/* Headlight Beam Reflection on the Road */}
        <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 w-[110%] h-20 bg-gradient-to-t from-amber-400/20 via-amber-300/10 to-transparent rounded-full blur-xl transition-opacity duration-500 ${isPlaying ? 'animate-headlight' : 'opacity-60'}`} />

        {/* Bus Shadow on Road */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[85%] h-5 bg-black/70 rounded-full blur-md" />

        {/* MAIN BUS SVG ILLUSTRATION */}
        <svg
          viewBox="0 0 500 300"
          className="w-full h-full drop-shadow-2xl overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Bus Paint Gradients */}
            <linearGradient id="busBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#991b1b" /> {/* Crimson Red */}
              <stop offset="60%" stopColor="#7f1d1d" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>

            <linearGradient id="busRoofGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fef3c7" /> {/* Cream White */}
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>

            <linearGradient id="glassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="headlightGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.8" />
            </linearGradient>

            {/* Chrome Rim Gradient */}
            <radialGradient id="chromeRim" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#334155" />
            </radialGradient>
          </defs>

          {/* Roof Luggage Carrier & Bags */}
          <g id="roof-luggage">
            {/* Metal Luggage Rack */}
            <path d="M 120 70 L 380 70 L 375 58 L 125 58 Z" fill="none" stroke="#94a3b8" strokeWidth="3" />
            <line x1="160" y1="58" x2="160" y2="70" stroke="#94a3b8" strokeWidth="2" />
            <line x1="220" y1="58" x2="220" y2="70" stroke="#94a3b8" strokeWidth="2" />
            <line x1="280" y1="58" x2="280" y2="70" stroke="#94a3b8" strokeWidth="2" />
            <line x1="340" y1="58" x2="340" y2="70" stroke="#94a3b8" strokeWidth="2" />

            {/* Luggage / Canvas Tarpaulin Bundles */}
            <rect x="140" y="44" width="70" height="15" rx="3" fill="#1e3a8a" /> {/* Blue Bag */}
            <rect x="220" y="40" width="80" height="19" rx="4" fill="#854d0e" /> {/* Brown Luggage */}
            <rect x="310" y="46" width="50" height="13" rx="3" fill="#065f46" /> {/* Green Canvas */}
            {/* Rope Straps */}
            <line x1="175" y1="40" x2="175" y2="70" stroke="#111827" strokeWidth="1.5" strokeDasharray="2,2" />
            <line x1="260" y1="38" x2="260" y2="70" stroke="#111827" strokeWidth="1.5" strokeDasharray="2,2" />
          </g>

          {/* MAIN BUS BODY */}
          <g id="bus-body">
            {/* Top White Roof Dome */}
            <path d="M 100 95 C 100 78, 120 68, 160 68 L 340 68 C 380 68, 400 78, 400 95 L 400 115 L 100 115 Z" fill="url(#busRoofGrad)" />

            {/* Lower Red Main Chassis */}
            <rect x="95" y="115" width="310" height="110" rx="12" fill="url(#busBodyGrad)" />

            {/* Side Golden Yellow Decorative Stripe */}
            <path d="M 95 168 L 405 168 L 405 178 L 95 178 Z" fill="#fbbf24" />

            {/* Front Grill & Bumper */}
            <rect x="390" y="180" width="22" height="42" rx="4" fill="#334155" stroke="#fbbf24" strokeWidth="2" />
            {/* Chrome Grille Lines */}
            <line x1="392" y1="188" x2="410" y2="188" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="392" y1="194" x2="410" y2="194" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="392" y1="200" x2="410" y2="200" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="392" y1="206" x2="410" y2="206" stroke="#cbd5e1" strokeWidth="2" />

            {/* Heavy Front Bumper */}
            <rect x="385" y="215" width="30" height="15" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            {/* Rear Bumper */}
            <rect x="85" y="215" width="18" height="15" rx="3" fill="#1e293b" />
          </g>

          {/* ODIA DESTINATION BOARD (Top Windshield Sign) */}
          <g id="destination-board">
            <rect x="250" y="80" width="130" height="24" rx="4" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
            {/* Odia Text: କଟକ ➔ ପୁରୀ */}
            <text
              x="315"
              y="97"
              fill="#fef08a"
              fontSize="12"
              fontWeight="bold"
              textAnchor="middle"
              className="font-odia tracking-wide"
            >
              କଟକ ➔ ପୁରୀ
            </text>
          </g>

          {/* WINDOWS */}
          <g id="windows">
            {/* Driver Front Windshield (Angled front view) */}
            <path d="M 330 102 L 395 102 C 398 102, 400 105, 398 112 L 392 155 C 391 158, 388 160, 385 160 L 330 160 Z" fill="url(#glassGrad)" stroke="#334155" strokeWidth="2" />

            {/* Passenger Side Windows */}
            <rect x="110" y="105" width="45" height="50" rx="4" fill="url(#glassGrad)" stroke="#334155" strokeWidth="1.5" />
            <rect x="162" y="105" width="48" height="50" rx="4" fill="url(#glassGrad)" stroke="#334155" strokeWidth="1.5" />
            <rect x="217" y="105" width="48" height="50" rx="4" fill="url(#glassGrad)" stroke="#334155" strokeWidth="1.5" />
            <rect x="272" y="105" width="50" height="50" rx="4" fill="url(#glassGrad)" stroke="#334155" strokeWidth="1.5" />

            {/* Window Curtains / Passenger Silhouettes */}
            <path d="M 110 105 Q 120 120, 130 105 Q 140 120, 155 105 Z" fill="#991b1b" opacity="0.8" />
            <path d="M 217 105 Q 230 120, 240 105 Q 250 120, 265 105 Z" fill="#991b1b" opacity="0.8" />

            {/* Driver Silhouette holding steering wheel */}
            <circle cx="365" cy="132" r="8" fill="#f8fafc" opacity="0.3" />
            <path d="M 355 155 Q 365 142, 375 155" stroke="#f8fafc" strokeWidth="2" fill="none" opacity="0.4" />
          </g>

          {/* HEADLIGHTS & LIGHT BEAMS */}
          <g id="headlights">
            {/* Front Headlight (Bright Dual Amber/Yellow) */}
            <circle cx="400" cy="188" r="7" fill="url(#headlightGlow)" className="animate-pulse" />
            <circle cx="400" cy="188" r="4" fill="#ffffff" />

            {/* Lower Fog Lamp */}
            <circle cx="396" cy="208" r="4" fill="#fbbf24" />

            {/* Red Rear Taillight */}
            <rect x="92" y="185" width="5" height="18" rx="2" fill="#ef4444" className={isPlaying ? 'animate-pulse' : ''} />
          </g>

          {/* WHEELS (Front & Rear) */}
          <g id="wheels">
            {/* Rear Wheels Pair */}
            <g transform="translate(160, 225)">
              <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#1e293b" strokeWidth="4" />
              <circle cx="0" cy="0" r="16" fill="url(#chromeRim)" />
              <circle cx="0" cy="0" r="6" fill="#1e293b" />
              {/* Spinning Hub Pattern when playing */}
              <g className={isPlaying ? 'animate-wheel-spin origin-center' : ''}>
                <line x1="-12" y1="0" x2="12" y2="0" stroke="#334155" strokeWidth="2" />
                <line x1="0" y1="-12" x2="0" y2="12" stroke="#334155" strokeWidth="2" />
              </g>
            </g>

            {/* Front Wheel */}
            <g transform="translate(340, 225)">
              <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#1e293b" strokeWidth="4" />
              <circle cx="0" cy="0" r="16" fill="url(#chromeRim)" />
              <circle cx="0" cy="0" r="6" fill="#1e293b" />
              {/* Spinning Hub Pattern when playing */}
              <g className={isPlaying ? 'animate-wheel-spin origin-center' : ''}>
                <line x1="-12" y1="0" x2="12" y2="0" stroke="#334155" strokeWidth="2" />
                <line x1="0" y1="-12" x2="0" y2="12" stroke="#334155" strokeWidth="2" />
              </g>
            </g>
          </g>

          {/* ODIA BUS NAME PLATE ON BODY */}
          <g id="bus-name-plate">
            <rect x="180" y="184" width="120" height="22" rx="4" fill="#0f172a" stroke="#fbbf24" strokeWidth="1" />
            <text
              x="240"
              y="199"
              fill="#fbbf24"
              fontSize="11"
              fontWeight="bold"
              textAnchor="middle"
              className="font-odia tracking-wider"
            >
              ଓଡ଼ିଆ ଡ୍ରାଇଭର
            </text>
          </g>
        </svg>

        {/* Floating Equalizer / Music Waves when playing */}
        {isPlaying && (
          <div className="absolute -top-6 right-8 flex items-end gap-1 h-6 px-2 py-1 rounded-full bg-neutral-900/80 border border-amber-500/30 backdrop-blur-sm">
            <div className="w-1 bg-amber-400 rounded-full animate-bounce h-3" style={{ animationDuration: '0.6s' }} />
            <div className="w-1 bg-amber-400 rounded-full animate-bounce h-5" style={{ animationDuration: '0.4s' }} />
            <div className="w-1 bg-amber-400 rounded-full animate-bounce h-2" style={{ animationDuration: '0.8s' }} />
            <div className="w-1 bg-amber-400 rounded-full animate-bounce h-4" style={{ animationDuration: '0.5s' }} />
          </div>
        )}
      </div>

      {/* BUS HORN BUTTON (Interactive - Near the Bus) */}
      <div className="mt-3 sm:mt-5 flex items-center justify-center">
        <button
          type="button"
          onClick={onHornClick}
          aria-label="Blow Bus Horn"
          className="group relative inline-flex items-center gap-2.5 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-neutral-950 font-bold shadow-lg shadow-amber-600/30 hover:shadow-amber-500/50 hover:scale-105 active:scale-95 transition-all duration-200 border border-amber-300/40 cursor-pointer"
        >
          <div className="p-1 rounded-full bg-neutral-950/20 text-neutral-950 group-hover:rotate-12 transition-transform">
            <Volume2 className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="text-sm sm:text-base font-extrabold tracking-wide font-odia">
            ବସ୍ ହର୍ନ୍ ବଜାନ୍ତୁ (PON PON) 🚍
          </span>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-200"></span>
          </span>
        </button>
      </div>
    </div>
  );
};
