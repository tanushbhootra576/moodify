import React from 'react'
import { motion } from 'framer-motion'

export default function SongCard({ video, onPlay, isFavorite, onToggleFavorite }) {
  const { snippet } = video
  const thumb = snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url

  return (
    <motion.div className="bg-surface rounded-2xl shadow-md border border-border p-4 cursor-pointer hover:shadow-lg hover:border-primary/50 transition-all" whileHover={{ y: -6 }} onClick={() => onPlay(video)}>
      <div className="relative rounded-xl overflow-hidden mb-4">
        <img src={thumb} alt={snippet.title} className="w-full h-48 object-cover rounded-xl" />
      </div>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-primary line-clamp-2" dangerouslySetInnerHTML={{ __html: snippet.title }} />
          <p className="text-xs text-secondary mt-1">{snippet.channelTitle}</p>
        </div>
        <button onClick={(e) => { e.stopPropagation(); onToggleFavorite(video) }} className="ml-2 p-2 rounded-md">
          {isFavorite ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-accent">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-secondary">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
        </button>
      </div>
    </motion.div>
  )
}
