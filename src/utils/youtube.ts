export type VideoInfo =
  | { type: 'youtube'; id: string }
  | { type: 'tiktok'; id: string }

export function parseVideo(url: string): VideoInfo | null {
  if (!url) return null
  const yt = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/)
  if (yt) return { type: 'youtube', id: yt[1] }
  const tt = url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/)
  if (tt) return { type: 'tiktok', id: tt[1] }
  const ttEmbed = url.match(/tiktok\.com\/embed\/(?:v2\/)?(\d+)/)
  if (ttEmbed) return { type: 'tiktok', id: ttEmbed[1] }
  return null
}

// Kept for backwards compatibility
export function parseYouTubeId(url: string): string | null {
  const v = parseVideo(url)
  return v?.type === 'youtube' ? v.id : null
}

export function youtubeThumbnail(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
}

export function youtubeEmbed(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
}

export function tiktokEmbed(videoId: string): string {
  return `https://www.tiktok.com/embed/v2/${videoId}`
}
