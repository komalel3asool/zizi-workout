import { useState } from 'react'
import { parseYouTubeId, thumbnailUrl, embedUrl } from '../utils/youtube'

interface Props {
  url: string
  title: string
}

export default function VideoEmbed({ url, title }: Props) {
  const [playing, setPlaying] = useState(false)
  const id = parseYouTubeId(url)

  if (!id) {
    return url ? (
      <a className="video-link" href={url} target="_blank" rel="noreferrer">▶ Watch reference video</a>
    ) : null
  }

  if (!playing) {
    return (
      <button className="video-thumb" onClick={() => setPlaying(true)} title={`Play: ${title}`}>
        <img src={thumbnailUrl(id)} alt={title} loading="lazy" />
        <span className="video-play">▶</span>
      </button>
    )
  }

  return (
    <div className="video-frame">
      <iframe
        src={embedUrl(id)}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
