import React from 'react';
import { HornEffect } from '../types';

interface HornBubbleProps {
  effects: HornEffect[];
}

export const HornBubble: React.FC<HornBubbleProps> = ({ effects }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
      {effects.map((effect) => (
        <div
          key={effect.id}
          style={{
            left: `${effect.x}%`,
            top: `${effect.y}%`,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 animate-horn-pop flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500 text-neutral-950 font-bold text-sm sm:text-base shadow-lg shadow-amber-500/40 border border-amber-300/80 whitespace-nowrap"
        >
          <span className="font-mono tracking-wider font-extrabold">{effect.text}</span>
          <span className="text-lg">🚍</span>
        </div>
      ))}
    </div>
  );
};
