import React from 'react';
import { X, Play, Volume2 } from 'lucide-react';
import { TrackItem } from '../types';

interface PlaylistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  playlist: TrackItem[];
  currentTrackIndex: number;
  isPlaying: boolean;
  onSelectTrack: (index: number) => void;
}

export const PlaylistDrawer: React.FC<PlaylistDrawerProps> = ({
  isOpen,
  onClose,
  playlist,
  currentTrackIndex,
  isPlaying,
  onSelectTrack,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end sm:justify-center items-center p-0 sm:p-4 bg-black/60 backdrop-blur-md transition-opacity">
      
      {/* Click Backdrop to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Drawer Container */}
      <div className="relative w-full max-w-lg bg-neutral-900 border-t sm:border border-white/10 rounded-t-3xl sm:rounded-2xl max-h-[80vh] sm:max-h-[600px] flex flex-col shadow-2xl overflow-hidden z-10 animate-in slide-in-from-bottom duration-300">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-neutral-900/90 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-odia text-neutral-100 leading-tight">
                ଓଡ଼ିଆ ଗୀତ ପ୍ଲେଲିଷ୍ଟ
              </h2>
              <p className="text-xs text-neutral-400">
                {playlist.length} Tracks in Odia Bus Journey
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Playlist"
            className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Playlist Track List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 divide-y divide-white/5">
          {playlist.length === 0 ? (
            <div className="py-12 text-center text-neutral-400 font-odia text-sm">
              ଗୀତ ସୂଚୀ ଲୋଡ୍ ହେଉଛି...
            </div>
          ) : (
            playlist.map((track, idx) => {
              const isActive = idx === currentTrackIndex;

              return (
                <button
                  key={track.id || idx}
                  type="button"
                  onClick={() => {
                    onSelectTrack(idx);
                  }}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500/15 border border-amber-500/30 text-amber-300 font-medium'
                      : 'hover:bg-neutral-800/60 text-neutral-200 border border-transparent'
                  }`}
                >
                  {/* Track Number / Playing indicator */}
                  <div className="w-6 text-center text-xs font-mono text-neutral-500 flex-shrink-0">
                    {isActive ? (
                      isPlaying ? (
                        <div className="flex items-end justify-center gap-0.5 h-4">
                          <div className="w-0.5 bg-amber-400 h-3 animate-bounce" />
                          <div className="w-0.5 bg-amber-400 h-4 animate-bounce" style={{ animationDelay: '0.2s' }} />
                          <div className="w-0.5 bg-amber-400 h-2 animate-bounce" style={{ animationDelay: '0.4s' }} />
                        </div>
                      ) : (
                        <Play className="w-3.5 h-3.5 text-amber-400 fill-current mx-auto" />
                      )
                    ) : (
                      idx + 1
                    )}
                  </div>

                  {/* Song Thumbnail */}
                  <img
                    src={track.thumbnailUrl}
                    alt={track.title}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-lg object-cover border border-white/10 flex-shrink-0 bg-neutral-800"
                  />

                  {/* Track Title & Artist */}
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-odia truncate ${isActive ? 'text-amber-300 font-semibold' : 'text-neutral-100'}`}>
                      {track.title}
                    </p>
                    <p className="text-xs text-neutral-400 truncate mt-0.5">
                      {track.artist}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-neutral-950/80 border-t border-white/5 text-center text-[11px] text-neutral-500 font-odia">
          “ରାସ୍ତା ଲମ୍ବା, ଗୀତ ଚାଲୁ ରହୁ।” • Official YouTube Player Integration
        </div>

      </div>
    </div>
  );
};
