/**
 * Utility functions for YouTube URLs and Video IDs
 */

export function extractYouTubeId(urlOrId: string): string | null {
  if (!urlOrId) return null;
  const trimmed = urlOrId.trim();

  // If it's already an 11-character YouTube ID (contains alphanumeric, _, -)
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  // Regular expression to match YouTube URLs
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = trimmed.match(regExp);

  if (match && match[2].length === 11) {
    return match[2];
  }

  return null;
}

export function getYouTubeThumbnail(youtubeId: string, quality: 'maxres' | 'hq' | 'default' = 'maxres'): string {
  if (!youtubeId) return 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80';
  if (quality === 'maxres') {
    return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  }
  if (quality === 'hq') {
    return `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
  }
  return `https://img.youtube.com/vi/${youtubeId}/default.jpg`;
}

export function getYouTubeEmbedUrl(youtubeId: string, autoplay: boolean = false): string {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    autoplay: autoplay ? '1' : '0',
  });
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`;
}
