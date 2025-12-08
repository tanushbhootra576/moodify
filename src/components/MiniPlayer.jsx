import React from 'react'
import { motion } from 'framer-motion'

export default function MiniPlayer({ currentSong, isPlaying, onTogglePlay, onNext, onPrevious, onExpand }) {
  if (!currentSong) return null
  const thumb = currentSong.snippet.thumbnails?.default?.url

  return (
    <motion.div initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] md:w-96 bg-surface rounded-2xl shadow-lg border border-border p-3 flex items-center gap-4 z-50">
      <img src={thumb} alt={currentSong.snippet.title} className="w-14 h-14 rounded-lg object-cover" />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-primary line-clamp-1">{currentSong.snippet.title}</div>
        <div className="text-xs text-secondary line-clamp-1">{currentSong.snippet.channelTitle}</div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onPrevious} className="p-2 rounded-md bg-surface border border-border hover:bg-surfaceHover text-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6V6zm3.5 6l8.5 6V6z" /></svg>
        </button>
        <button onClick={onTogglePlay} className="p-2 rounded-full bg-primary text-background hover:bg-primary/90">
          {isPlaying ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          )}
        </button>
        <button onClick={onNext} className="p-2 rounded-md bg-surface border border-border hover:bg-surfaceHover text-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 6v12h2V6h-2zM2 6h2v12H2V6z" /></svg>
        </button>
        <button onClick={() => onExpand && onExpand()} className="p-2 rounded-md bg-surface border border-border hover:bg-surfaceHover text-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h6v2H7v4H5V3zm14 0v6h-2V5h-4V3h6zM5 21h6v-2H7v-4H5v6zm14-6v4h-4v2h6v-6h-2z" /></svg>
        </button>
      </div>
    </motion.div>
  )
}
