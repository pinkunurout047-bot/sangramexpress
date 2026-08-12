import { TrackItem } from '../types';

export const PLAYLIST_ID = 'PLUJEw7HiPG_k0napJLm5vpw49R3CfzTa-';

// In-memory cache for track titles and authors
const trackMetadataCache: Record<string, { title: string; artist: string }> = {};

/**
 * Get high resolution thumbnail for a YouTube video ID
 */
export function getYouTubeThumbnail(videoId: string): string {
  if (!videoId) return 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80';
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

/**
 * Fetch video metadata via YouTube oEmbed / noembed proxy
 */
export async function fetchVideoDetails(videoId: string): Promise<{ title: string; artist: string }> {
  if (trackMetadataCache[videoId]) {
    return trackMetadataCache[videoId];
  }

  try {
    const res = await fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${videoId}`);
    if (res.ok) {
      const data = await res.json();
      const title = data.title || `Odia Song (${videoId})`;
      const artist = data.author_name || 'Odia Music';
      trackMetadataCache[videoId] = { title, artist };
      return { title, artist };
    }
  } catch (err) {
    console.warn(`Could not fetch details for ${videoId}`, err);
  }

  return { title: `Odia Track (${videoId.slice(0, 5)})`, artist: 'Odia Bus Driver' };
}

/**
 * Format seconds to MM:SS
 */
export function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}
