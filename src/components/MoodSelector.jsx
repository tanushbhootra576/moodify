import React from 'react'

const moods = [
    { id: 'happy', name: 'Happy' },
    { id: 'sad', name: 'Sad' },
    { id: 'romantic', name: 'Romantic' },
    { id: 'energetic', name: 'Energetic' },
    { id: 'chill', name: 'Chill' },
    { id: 'focus', name: 'Focus' },
    { id: 'party', name: 'Party' },
    { id: 'workout', name: 'Workout' }
]

export default function MoodSelector({ selectedMood, onFetch }) {
    return (
        <div className="w-full py-6">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex gap-3 flex-wrap justify-center">
                    {moods.map((m) => (
                        <button
                            key={m.id}
                            onClick={() => onFetch({ mood: m.name, count: 30, type: 'video' })}
                            className={`px-6 py-3 rounded-2xl text-sm font-medium transition-all shadow-sm border ${selectedMood === m.name
                                ? 'bg-primary text-background border-primary shadow-md'
                                : 'bg-surface text-primary border-border hover:bg-surfaceHover hover:border-primary/50'
                                }`}
                        >
                            {m.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
