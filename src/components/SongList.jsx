import React from 'react'
import SongCard from './SongCard'
import { motion } from 'framer-motion'

export default function SongList({ songs, onPlay, favorites = [], onToggleFavorite = () => { } }) {
  if (!songs || songs.length === 0) return null

  return (
    <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {songs.map((video) => (
        <SongCard
          key={video.id.videoId}
          video={video}
          onPlay={onPlay}
          isFavorite={favorites.some(f => f.id.videoId === video.id.videoId)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </motion.div>
  )
}
