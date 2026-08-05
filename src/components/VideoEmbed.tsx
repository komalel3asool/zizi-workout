import { useState } from 'react'
import { parseVideo, youtubeThumbnail, youtubeEmbed, tiktokEmbed } from '../utils/youtube'

interface Props {
  url: string
  title: string
}

export default function VideoEmbed({ url, title }: Props) {
  const [playing, setPlaying] = useState(false)
  const video = parseVideo(url)

  if (!video) {
    return url ? (
      <a className="video-link" href={url} target="_blank" rel="noreferrer">▶ Watch reference video</a>
    ) : null
  }

  if (video.type === 'youtube') {
    if (!playing) {
      return (
        <button className="video-thumb" onClick={() => setPlaying(true)} title={`Play: ${title}`}>
          <img src={youtubeThumbnail(video.id)} alt={title} loading="lazy" />
          <span className="video-play">▶</span>
        </button>
      )
    }
    return (
      <div className="video-frame">
        <iframe
          src={youtubeEmbed(video.id)}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  // TikTok — vertical 9:16 player
  if (!playing) {
    return (
      <button className="video-thumb tiktok-thumb" onClick={() => setPlaying(true)} title={`Play: ${title}`}>
        <span className="tiktok-badge">TikTok</span>
        <span className="video-play">▶</span>
        <span className="tiktok-hint">Tap to load video</span>
      </button>
    )
  }
  return (
    <div className="video-frame tiktok-frame">
      <iframe
        src={tiktokEmbed(video.id)}
        title={title}
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
