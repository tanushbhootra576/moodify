import React from 'react'

const languages = [
  { id: 'hindi', name: 'Hindi' },
  { id: 'english', name: 'English' },
  { id: 'punjabi', name: 'Punjabi' }
]

const genres = [
  { id: 'bollywood', name: 'Bollywood' },
  { id: 'indie', name: 'Indie' },
  { id: 'classical', name: 'Classical' },
  { id: 'devotional', name: 'Devotional' },
  { id: 'lofi', name: 'Lo-Fi' },
  { id: 'pop', name: 'Pop' }
]

export default function Filters({ selectedLanguage, onLanguageChange, selectedGenre, onGenreChange }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-sm font-semibold text-primary mb-3">Languages</h4>
          <div className="flex gap-3 flex-wrap">
            {languages.map((l) => (
              <button
                key={l.id}
                onClick={() => onLanguageChange(l.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedLanguage === l.id ? 'bg-primary text-background' : 'bg-surface border border-border text-secondary hover:text-primary hover:border-primary/50'
                  }`}
              >
                {l.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-primary mb-3">Genres</h4>
          <div className="flex gap-3 flex-wrap">
            {genres.map((g) => (
              <button
                key={g.id}
                onClick={() => onGenreChange(g.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedGenre === g.id ? 'bg-primary text-background' : 'bg-surface border border-border text-secondary hover:text-primary hover:border-primary/50'
                  }`}
              >
                {g.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
