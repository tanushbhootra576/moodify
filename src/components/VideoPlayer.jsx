import React, { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import YouTube from 'react-youtube'

export default function VideoPlayer({ videoId, title, onClose, onNext, onPrevious, isPlaying, onTogglePlay }) {
  const playerRef = useRef(null)

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: isPlaying ? 1 : 0,
      controls: 1,
      modestbranding: 1,
      playsinline: 1
    }
  }

  useEffect(() => {
    if (!playerRef.current) return
    if (isPlaying) playerRef.current.target?.playVideo()
    else playerRef.current.target?.pauseVideo()
  }, [isPlaying])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
      <motion.div className="w-full max-w-4xl bg-surface rounded-2xl overflow-hidden shadow-2xl border border-border" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-primary line-clamp-1">{title}</div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onPrevious} className="p-2 rounded-md bg-surface border border-border hover:bg-surfaceHover text-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 6v12l-7-6 7-6z" />
                <path d="M5 6h2v12H5z" />
              </svg>
            </button>
            <button onClick={onTogglePlay} className="p-3 rounded-full bg-primary text-background hover:bg-primary/90">
              {isPlaying ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8 0h4V5h-4v14z" /></svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>
            <button onClick={onNext} className="p-2 rounded-md bg-surface border border-border hover:bg-surfaceHover text-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 6l7 6-7 6V6z" />
                <path d="M17 6h2v12h-2z" />
              </svg>

            </button>
            <button onClick={onClose} className="p-2 rounded-md bg-surface border border-border hover:bg-surfaceHover text-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" /></svg>
            </button>
          </div>
        </div>
        <div className="w-full h-[60vh] bg-black">
          <YouTube videoId={videoId} opts={opts} onReady={(e) => (playerRef.current = e)} onEnd={() => onNext && onNext()} className="w-full h-full" />
        </div>
      </motion.div>
    </motion.div>
  )
}
