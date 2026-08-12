import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, ListMusic, Loader2 } from 'lucide-react';
import { PlayerState } from '../types';
import { formatTime } from '../utils/youtube';

interface MusicPlayerBarProps {
  playerState: PlayerState;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onSeek: (seconds: number) => void;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
  onTogglePlaylist: () => void;
  isPlaylistOpen: boolean;
}

export const MusicPlayerBar: React.FC<MusicPlayerBarProps> = ({
  playerState,
  onPlay,
  onPause,
  onNext,
  onPrevious,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onTogglePlaylist,
  isPlaylistOpen,
}) => {
  const { status, currentTrack, currentTime, duration, volume, isMuted, playlist } = playerState;

  const isPlaying = status === 'playing';
  const isLoading = status === 'loading' || status === 'buffering';

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    const targetSeconds = (val / 100) * duration;
    onSeek(targetSeconds);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 px-2 sm:px-6 pb-2 sm:pb-4 pt-1 pointer-events-auto">
      <div className="max-w-4xl mx-auto rounded-2xl bg-neutral-900/85 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/80 p-3 sm:p-4 text-neutral-100 transition-all duration-300">
        
        {/* TOP SEEK BAR & TIME DISPLAY */}
        <div className="w-full mb-2 sm:mb-3">
          <div className="relative group flex items-center gap-3">
            <span className="text-[11px] sm:text-xs font-mono text-neutral-400 min-w-[36px] text-right">
              {formatTime(currentTime)}
            </span>
            
            <div className="relative flex-1 flex items-center h-4 cursor-pointer">
              {/* Seek Track Background */}
              <div className="w-full h-1.5 sm:h-2 bg-neutral-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 rounded-full transition-all duration-150"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Native Seek Input Slider overlay */}
              <input
                type="range"
                min="0"
                max="100"
                step="0.1"
                value={isNaN(progressPercent) ? 0 : progressPercent}
                onChange={handleSeekChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                aria-label="Seek progress"
              />
            </div>

            <span className="text-[11px] sm:text-xs font-mono text-neutral-400 min-w-[36px]">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* MAIN CONTROLS & TRACK DETAILS ROW */}
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          
          {/* TRACK INFO & THUMBNAIL */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 max-w-[200px] sm:max-w-xs">
            {currentTrack?.thumbnailUrl ? (
              <img
                src={currentTrack.thumbnailUrl}
                alt={currentTrack.title}
                referrerPolicy="no-referrer"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover shadow-md border border-white/10 flex-shrink-0"
              />
            ) : (
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-neutral-800 flex items-center justify-center border border-white/10 flex-shrink-0">
                <ListMusic className="w-5 h-5 text-neutral-500" />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <h3 className="text-xs sm:text-sm font-semibold truncate text-neutral-100 font-odia leading-tight">
                {currentTrack?.title || 'ଓଡ଼ିଆ ଗୀତ ଲୋଡ୍ ହେଉଛି...'}
              </h3>
              <p className="text-[11px] sm:text-xs text-amber-400/90 truncate mt-0.5">
                {currentTrack?.artist || 'Odia Bus Driver'}
              </p>
            </div>
          </div>

          {/* PLAYBACK CONTROL BUTTONS */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
            {/* PREVIOUS BUTTON */}
            <button
              type="button"
              onClick={onPrevious}
              aria-label="Previous Track"
              className="p-2 sm:p-2.5 rounded-full text-neutral-300 hover:text-white hover:bg-neutral-800/80 active:scale-95 transition-all cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <SkipBack className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
            </button>

            {/* PLAY / PAUSE BUTTON */}
            <button
              type="button"
              onClick={isPlaying ? onPause : onPlay}
              disabled={isLoading && !currentTrack}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="p-3 sm:p-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/25 transition-all cursor-pointer min-w-[48px] min-h-[48px] flex items-center justify-center"
            >
              {isLoading ? (
                <Loader2 className="w-6 h-6 animate-spin text-neutral-950" />
              ) : isPlaying ? (
                <Pause className="w-6 h-6 fill-current" />
              ) : (
                <Play className="w-6 h-6 fill-current ml-0.5" />
              )}
            </button>

            {/* NEXT BUTTON */}
            <button
              type="button"
              onClick={onNext}
              aria-label="Next Track"
              className="p-2 sm:p-2.5 rounded-full text-neutral-300 hover:text-white hover:bg-neutral-800/80 active:scale-95 transition-all cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <SkipForward className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
            </button>
          </div>

          {/* VOLUME & PLAYLIST TOGGLE */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
            {/* VOLUME BUTTON (DESKTOP / TABLET SLIDER) */}
            <div className="hidden sm:flex items-center gap-2 group relative">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="p-2 rounded-full text-neutral-400 hover:text-white transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-5 h-5 text-rose-400" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>
              
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                aria-label="Volume"
                className="w-16 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* PLAYLIST PANEL TOGGLE BUTTON */}
            <button
              type="button"
              onClick={onTogglePlaylist}
              aria-label="Toggle Playlist"
              className={`relative p-2.5 rounded-xl border transition-all cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center ${
                isPlaylistOpen
                  ? 'bg-amber-500 text-neutral-950 border-amber-400 font-bold shadow-md'
                  : 'bg-neutral-800/80 text-neutral-300 border-white/10 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <ListMusic className="w-5 h-5" />
              {playlist.length > 0 && (
                <span className={`absolute -top-1.5 -right-1.5 px-1.5 py-0.5 text-[10px] rounded-full font-bold ${
                  isPlaylistOpen ? 'bg-neutral-950 text-amber-400' : 'bg-amber-500 text-neutral-950'
                }`}>
                  {playlist.length}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
