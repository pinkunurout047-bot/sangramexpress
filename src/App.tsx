import React, { useEffect, useRef, useState, useCallback } from 'react';
import { BusIllustration } from './components/BusIllustration';
import { HornBubble } from './components/HornBubble';
import { MusicPlayerBar } from './components/MusicPlayerBar';
import { PlaylistDrawer } from './components/PlaylistDrawer';
import { AtmosphereBackground } from './components/AtmosphereBackground';
import { PlayerState, TrackItem, HornEffect, YTPlayer } from './types';
import { PLAYLIST_ID, getYouTubeThumbnail, fetchVideoDetails } from './utils/youtube';
import { playBusHornSound } from './utils/audio';
import { Play, Sparkles, RefreshCw, AlertCircle } from 'lucide-react';

export default function App() {
  const playerRef = useRef<YTPlayer | null>(null);
  const timerRef = useRef<number | null>(null);

  // Player state
  const [playerState, setPlayerState] = useState<PlayerState>({
    status: 'loading',
    currentTrackIndex: 0,
    currentTrack: null,
    currentTime: 0,
    duration: 0,
    volume: 100,
    isMuted: false,
    playlist: [],
    errorMessage: null,
    autoplayBlocked: false,
  });

  // UI state
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  const [hornEffects, setHornEffects] = useState<HornEffect[]>([]);

  // Horn trigger logic
  const handleHornClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    // 1. Play audio synthesized horn sound
    playBusHornSound();

    // 2. Add visual floating text effect
    const rect = e.currentTarget.getBoundingClientRect();
    const xPercentage = Math.min(Math.max((rect.left + rect.width / 2) / window.innerWidth * 100, 15), 85);
    const yPercentage = Math.min(Math.max((rect.top - 20) / window.innerHeight * 100, 15), 80);

    const newEffect: HornEffect = {
      id: Date.now().toString() + Math.random().toString(),
      x: xPercentage,
      y: yPercentage,
      text: 'PON PON',
    };

    setHornEffects((prev) => [...prev, newEffect]);

    // Auto remove after animation completes (1 sec)
    setTimeout(() => {
      setHornEffects((prev) => prev.filter((eff) => eff.id !== newEffect.id));
    }, 1000);
  }, []);

  // Update track details from active player state
  const syncTrackMetadata = useCallback(async (player: YTPlayer) => {
    try {
      const index = player.getPlaylistIndex();
      const videoData = player.getVideoData();
      const videoId = videoData?.video_id;

      if (!videoId) return;

      const duration = player.getDuration() || 0;
      const thumbnail = getYouTubeThumbnail(videoId);

      let title = videoData.title;
      let artist = videoData.author || 'Odia Music';

      // If YouTube title is missing or generic, fetch via oEmbed
      if (!title || title.length === 0) {
        const details = await fetchVideoDetails(videoId);
        title = details.title;
        artist = details.artist;
      }

      const activeTrack: TrackItem = {
        id: videoId,
        title: title || 'Odia Song',
        artist: artist || 'Odia Bus Driver',
        thumbnailUrl: thumbnail,
        duration: duration,
        index: index >= 0 ? index : 0,
      };

      setPlayerState((prev) => ({
        ...prev,
        currentTrackIndex: index >= 0 ? index : prev.currentTrackIndex,
        currentTrack: activeTrack,
        duration: duration > 0 ? duration : prev.duration,
      }));
    } catch (err) {
      console.warn('Error syncing track metadata:', err);
    }
  }, []);

  // Load playlist items metadata
  const loadPlaylistTracks = useCallback(async (player: YTPlayer) => {
    try {
      const playlistVideoIds = player.getPlaylist();
      if (!playlistVideoIds || !Array.isArray(playlistVideoIds) || playlistVideoIds.length === 0) {
        return;
      }

      const tracks: TrackItem[] = await Promise.all(
        playlistVideoIds.map(async (vidId, idx) => {
          const details = await fetchVideoDetails(vidId);
          return {
            id: vidId,
            title: details.title,
            artist: details.artist,
            thumbnailUrl: getYouTubeThumbnail(vidId),
            index: idx,
          };
        })
      );

      setPlayerState((prev) => ({
        ...prev,
        playlist: tracks,
      }));
    } catch (err) {
      console.warn('Error loading playlist tracks:', err);
    }
  }, []);

  // Timer loop for time & state synchronization
  useEffect(() => {
    if (playerState.status === 'playing') {
      timerRef.current = window.setInterval(() => {
        if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
          const curTime = playerRef.current.getCurrentTime() || 0;
          const durTime = playerRef.current.getDuration() || 0;
          const curIndex = playerRef.current.getPlaylistIndex();

          setPlayerState((prev) => {
            // Check if active track index shifted
            if (curIndex !== prev.currentTrackIndex && playerRef.current) {
              syncTrackMetadata(playerRef.current);
            }
            return {
              ...prev,
              currentTime: curTime,
              duration: durTime > 0 ? durTime : prev.duration,
              currentTrackIndex: curIndex >= 0 ? curIndex : prev.currentTrackIndex,
            };
          });
        }
      }, 500);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [playerState.status, playerState.currentTrackIndex, syncTrackMetadata]);

  // YouTube API Events
  const handlePlayerReady = useCallback((event: { target: YTPlayer }) => {
    const player = event.target;
    playerRef.current = player;

    // Retrieve initial playlist
    loadPlaylistTracks(player);
    syncTrackMetadata(player);

    setPlayerState((prev) => ({
      ...prev,
      status: 'paused',
      errorMessage: null,
    }));
  }, [loadPlaylistTracks, syncTrackMetadata]);

  const handlePlayerStateChange = useCallback((event: { data: number; target: YTPlayer }) => {
    const player = event.target;
    const YT = window.YT;

    if (!YT) return;

    switch (event.data) {
      case YT.PlayerState.PLAYING:
        setPlayerState((prev) => ({
          ...prev,
          status: 'playing',
          errorMessage: null,
          autoplayBlocked: false,
        }));
        syncTrackMetadata(player);
        break;

      case YT.PlayerState.PAUSED:
        setPlayerState((prev) => ({
          ...prev,
          status: 'paused',
        }));
        break;

      case YT.PlayerState.BUFFERING:
        setPlayerState((prev) => ({
          ...prev,
          status: 'buffering',
        }));
        break;

      case YT.PlayerState.ENDED:
        setPlayerState((prev) => ({
          ...prev,
          status: 'ended',
        }));
        break;

      case YT.PlayerState.CUED:
        setPlayerState((prev) => ({
          ...prev,
          status: 'cued',
        }));
        break;

      default:
        break;
    }
  }, [syncTrackMetadata]);

  const handlePlayerError = useCallback((event: { data: number }) => {
    console.error('YouTube Player Error Code:', event.data);
    setPlayerState((prev) => ({
      ...prev,
      status: 'error',
      errorMessage: 'ୟୁଟ୍ୟୁବ୍ ଗୀତ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ। ଦୟାକରି ପୁନର୍ବାର ଚେଷ୍ଟା କରନ୍ତୁ।',
    }));
  }, []);

  // Initialize YouTube IFrame Player API
  useEffect(() => {
    const initYT = () => {
      if (window.YT && window.YT.Player) {
        if (!playerRef.current) {
          try {
            new window.YT.Player('youtube-player-hidden', {
              height: '1',
              width: '1',
              playerVars: {
                listType: 'playlist',
                list: PLAYLIST_ID,
                autoplay: 0,
                controls: 0,
                disablekb: 1,
                fs: 0,
                modestbranding: 1,
                rel: 0,
                playsinline: 1,
              },
              events: {
                onReady: handlePlayerReady,
                onStateChange: handlePlayerStateChange,
                onError: handlePlayerError,
              },
            });
          } catch (err) {
            console.error('Failed to instantiate YouTube player:', err);
          }
        }
      }
    };

    if (window.YT && window.YT.Player) {
      initYT();
    } else {
      window.onYouTubeIframeAPIReady = () => {
        initYT();
      };

      // Inject API script if not present
      if (!document.getElementById('yt-iframe-script')) {
        const script = document.createElement('script');
        script.id = 'yt-iframe-script';
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore cleanup error
        }
        playerRef.current = null;
      }
    };
  }, [handlePlayerReady, handlePlayerStateChange, handlePlayerError]);

  // Controls Handlers
  const handlePlay = () => {
    if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
      try {
        playerRef.current.playVideo();
      } catch (err) {
        console.warn('Autoplay exception caught:', err);
        setPlayerState((prev) => ({ ...prev, autoplayBlocked: true }));
      }
    }
  };

  const handlePause = () => {
    if (playerRef.current && typeof playerRef.current.pauseVideo === 'function') {
      playerRef.current.pauseVideo();
    }
  };

  const handleNext = () => {
    if (playerRef.current && typeof playerRef.current.nextVideo === 'function') {
      playerRef.current.nextVideo();
    }
  };

  const handlePrevious = () => {
    if (playerRef.current && typeof playerRef.current.previousVideo === 'function') {
      playerRef.current.previousVideo();
    }
  };

  const handleSeek = (seconds: number) => {
    if (playerRef.current && typeof playerRef.current.seekTo === 'function') {
      playerRef.current.seekTo(seconds, true);
      setPlayerState((prev) => ({ ...prev, currentTime: seconds }));
    }
  };

  const handleVolumeChange = (vol: number) => {
    if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
      playerRef.current.setVolume(vol);
      setPlayerState((prev) => ({
        ...prev,
        volume: vol,
        isMuted: vol === 0,
      }));
    }
  };

  const handleToggleMute = () => {
    if (playerRef.current) {
      if (playerState.isMuted) {
        playerRef.current.unMute();
        setPlayerState((prev) => ({ ...prev, isMuted: false }));
      } else {
        playerRef.current.mute();
        setPlayerState((prev) => ({ ...prev, isMuted: true }));
      }
    }
  };

  const handleSelectTrack = (index: number) => {
    if (playerRef.current && typeof playerRef.current.playVideoAt === 'function') {
      playerRef.current.playVideoAt(index);
      setIsPlaylistOpen(false);
    }
  };

  const handleRetry = () => {
    setPlayerState((prev) => ({ ...prev, status: 'loading', errorMessage: null }));
    if (playerRef.current) {
      try {
        playerRef.current.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    }
    // Re-trigger ready
    if (window.onYouTubeIframeAPIReady) {
      window.onYouTubeIframeAPIReady();
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between items-center text-neutral-100 overflow-x-hidden selection:bg-amber-500 selection:text-black">
      
      {/* ATMOSPHERE BACKDROP */}
      <AtmosphereBackground isPlaying={playerState.status === 'playing'} />

      {/* FLOATING HORN BUBBLE ANIMATION */}
      <HornBubble effects={hornEffects} />

      {/* HIDDEN OFFICIAL YOUTUBE PLAYER IFRAME */}
      <div
        id="youtube-player-hidden"
        className="absolute top-0 left-0 w-1 h-1 opacity-0 pointer-events-none -z-50 overflow-hidden"
      />

      {/* TOP HEADER / TITLE SECTION */}
      <header className="w-full pt-6 sm:pt-10 px-4 text-center z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Odia Highway Journey</span>
        </div>

        {/* TITLE IN ODIA SCRIPT */}
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-odia text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 drop-shadow-md">
          ଓଡ଼ିଆ ବସ୍ ଡ୍ରାଇଭର
        </h1>

        {/* SUBTITLE */}
        <p className="mt-2 text-sm sm:text-lg text-neutral-300 font-odia italic font-medium max-w-md mx-auto opacity-90">
          “ରାସ୍ତା ଲମ୍ବା, ଗୀତ ଚାଲୁ ରହୁ।”
        </p>
      </header>

      {/* CENTER MAIN VISUAL HERO - ODIA BUS */}
      <main className="w-full flex-1 flex flex-col items-center justify-center py-2 sm:py-6 z-10">
        
        {/* Error notification banner */}
        {playerState.errorMessage && (
          <div className="mb-4 px-4 py-2.5 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs sm:text-sm flex items-center gap-2 max-w-md mx-4 shadow-lg backdrop-blur-md">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span className="font-odia flex-1">{playerState.errorMessage}</span>
            <button
              type="button"
              onClick={handleRetry}
              className="p-1 hover:bg-rose-900 rounded-md transition-colors"
            >
              <RefreshCw className="w-4 h-4 text-rose-300" />
            </button>
          </div>
        )}

        {/* Bus Component */}
        <BusIllustration
          isPlaying={playerState.status === 'playing'}
          onHornClick={handleHornClick}
        />

        {/* Tap to Start Journey Prompt (Mobile friendly initial start) */}
        {playerState.status !== 'playing' && playerState.status !== 'loading' && (
          <div className="mt-2 sm:mt-4 text-center z-20">
            <button
              type="button"
              onClick={handlePlay}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900/90 border border-amber-500/40 hover:border-amber-400 text-amber-300 hover:text-amber-200 text-xs sm:text-sm font-semibold font-odia shadow-xl backdrop-blur-md transition-all active:scale-95 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current text-amber-400 group-hover:scale-110 transition-transform" />
              <span>ଯାତ୍ରା ଆରମ୍ଭ କରନ୍ତୁ (Play Odia Song) 🎵</span>
            </button>
          </div>
        )}
      </main>

      {/* BOTTOM GLASSMORPHISM MUSIC PLAYER */}
      <MusicPlayerBar
        playerState={playerState}
        onPlay={handlePlay}
        onPause={handlePause}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onToggleMute={handleToggleMute}
        onTogglePlaylist={() => setIsPlaylistOpen(!isPlaylistOpen)}
        isPlaylistOpen={isPlaylistOpen}
      />

      {/* PLAYLIST DRAWER */}
      <PlaylistDrawer
        isOpen={isPlaylistOpen}
        onClose={() => setIsPlaylistOpen(false)}
        playlist={playerState.playlist}
        currentTrackIndex={playerState.currentTrackIndex}
        isPlaying={playerState.status === 'playing'}
        onSelectTrack={handleSelectTrack}
      />

    </div>
  );
}
