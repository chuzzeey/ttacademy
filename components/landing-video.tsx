'use client'

import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'

export default function LandingVideo({ autoPlay = true }: { autoPlay?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playbackBlocked, setPlaybackBlocked] = useState(false)

  const startPlayback = () => {
    const video = videoRef.current
    if (!video) return

    video.muted = false
    video.currentTime = 0
    void video.play()
      .then(() => setPlaybackBlocked(false))
      .catch(() => setPlaybackBlocked(true))
  }

  useEffect(() => {
    if (!autoPlay) return

    const video = videoRef.current
    if (!video) return

    if (!video.paused) {
      setPlaybackBlocked(false)
      return
    }

    video.muted = false
    video.currentTime = 0
    void video.play()
      .then(() => setPlaybackBlocked(false))
      .catch(() => setPlaybackBlocked(true))
  }, [autoPlay])

  return (
    <>
      <video
        ref={videoRef}
        autoPlay={autoPlay}
        controls
        playsInline
        preload={autoPlay ? 'auto' : 'metadata'}
        muted={false}
        onPlaying={() => setPlaybackBlocked(false)}
        aria-label="Video about accessible learning at Tech Trailblazer Academy"
      >
        <source src="/videos/program-accessibility.mp4" type="video/mp4" />
        Your browser does not support embedded videos.
      </video>
      {playbackBlocked && (
        <div className="landing-video__play-prompt" aria-live="polite">
          <button
            type="button"
            className="landing-button landing-button--solid"
            onClick={startPlayback}
          >
            <Play aria-hidden="true" size={16} />
            Play video with sound
          </button>
        </div>
      )}
    </>
  )
}
