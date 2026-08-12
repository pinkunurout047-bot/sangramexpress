/**
 * YouTube IFrame API Types & Application State Models
 */

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  thumbnailUrl: string;
  duration?: number;
  index: number;
}

export type PlaybackStatus = 'unstarted' | 'ended' | 'playing' | 'paused' | 'buffering' | 'cued' | 'loading' | 'error';

export interface PlayerState {
  status: PlaybackStatus;
  currentTrackIndex: number;
  currentTrack: TrackItem | null;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  playlist: TrackItem[];
  errorMessage: string | null;
  autoplayBlocked: boolean;
}

export interface HornEffect {
  id: string;
  x: number;
  y: number;
  text: string;
}

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string | HTMLElement,
        config: {
          height?: string | number;
          width?: string | number;
          videoId?: string;
          playerVars?: Record<string, any>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number; target: YTPlayer }) => void;
            onError?: (event: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  nextVideo: () => void;
  previousVideo: () => void;
  playVideoAt: (index: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  getVolume: () => number;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  getDuration: () => number;
  getCurrentTime: () => number;
  getPlaylist: () => string[];
  getPlaylistIndex: () => number;
  getVideoData: () => {
    video_id: string;
    title: string;
    author: string;
  };
  getPlayerState: () => number;
  destroy: () => void;
}
