import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import MoodSelector from './components/MoodSelector';
import SongList from './components/SongList';
import VideoPlayer from './components/VideoPlayer';
import MiniPlayer from './components/MiniPlayer';
import Filters from './components/Filters';
import './styles/main.css';

const API_KEY = import.meta.env.VITE_API_KEY;

export default function App() {
    const [mood, setMood] = useState('');
    const [language, setLanguage] = useState('hindi');
    const [genre, setGenre] = useState('bollywood');
    const [songs, setSongs] = useState([]);
    const [queue, setQueue] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [currentVideo, setCurrentVideo] = useState(null);
    const [currentTitle, setCurrentTitle] = useState('');
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    const toggleDarkMode = () => setDarkMode(!darkMode);

    const fetchSongs = async ({ mood, count, type }) => {
        setMood(mood);
        setLoading(true);
        setSongs([]);
        setQueue([]);
        setCurrentIndex(-1);
        setCurrentVideo(null);
        setIsPlaying(false);
        setIsSearching(false);

        const query = `${mood} ${language} ${genre} ${type} songs`;

        const response = await fetch(
            `https://www.googleapis.com/youtube/v3/search?part=snippet&type=${type}&q=${encodeURIComponent(query)}&key=${API_KEY}&maxResults=${count}`
        );

        const data = await response.json();
        setSongs(data.items || []);
        setQueue(data.items || []);
        setLoading(false);
    };

    const handleSearch = async (query) => {
        setSearchQuery(query);

        if (!query.trim()) {
            setIsSearching(false);
            setSongs([]);
            return;
        }

        setIsSearching(true);
        setLoading(true);
        setSongs([]);

        const response = await fetch(
            `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodeURIComponent(query)}&key=${API_KEY}&maxResults=15`
        );

        const data = await response.json();
        setSongs(data.items || []);
        setQueue(data.items || []);
        setLoading(false);
    };

    const handlePlay = (video) => {
        const index = queue.findIndex(v => v.id.videoId === video.id.videoId);
        setCurrentIndex(index !== -1 ? index : 0);
        setCurrentVideo(video.id.videoId);
        setCurrentTitle(video.snippet.title);
        setIsPlaying(true);
    };

    const handleNext = () => {
        if (currentIndex < queue.length - 1) {
            const next = currentIndex + 1;
            setCurrentIndex(next);
            setCurrentVideo(queue[next].id.videoId);
            setCurrentTitle(queue[next].snippet.title);
            setIsPlaying(true);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            const prev = currentIndex - 1;
            setCurrentIndex(prev);
            setCurrentVideo(queue[prev].id.videoId);
            setCurrentTitle(queue[prev].snippet.title);
            setIsPlaying(true);
        }
    };

    return (
        <div className="min-h-screen bg-background text-primary font-sans transition-colors duration-300">
            <Header onSearch={handleSearch} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

            <main className="max-w-7xl mx-auto px-6 pb-32 pt-4">
                {!isSearching && !mood && songs.length === 0 && (
                    <div className="py-16 text-center">
                        <h1 className="text-5xl font-semibold tracking-tight text-primary">
                            Music for every mood
                        </h1>
                        <p className="text-secondary text-lg mt-3">
                            Pick a mood and enjoy a curated playlist.
                        </p>
                    </div>
                )}

                <MoodSelector selectedMood={mood} onFetch={fetchSongs} />

                {!isSearching && !songs.length && (
                    <Filters
                        selectedLanguage={language}
                        onLanguageChange={setLanguage}
                        selectedGenre={genre}
                        onGenreChange={setGenre}
                    />
                )}

                {loading && (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin h-10 w-10 border-4 border-primary/20 border-t-primary rounded-full"></div>
                    </div>
                )}

                {!loading && songs.length > 0 && (
                    <SongList songs={songs} onPlay={handlePlay} />
                )}
            </main>

            <AnimatePresence>
                {currentVideo && (
                    <VideoPlayer
                        videoId={currentVideo}
                        title={currentTitle}
                        onClose={() => setCurrentVideo(null)}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                        isPlaying={isPlaying}
                        onTogglePlay={() => setIsPlaying(!isPlaying)}
                    />
                )}
            </AnimatePresence>

            {/* <AnimatePresence>
                {currentIndex >= 0 && queue[currentIndex] && (
                    <MiniPlayer
                        currentSong={queue[currentIndex]}
                        isPlaying={isPlaying}
                        onTogglePlay={() => setIsPlaying(!isPlaying)}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                        onExpand={() => setCurrentVideo(queue[currentIndex].id.videoId)}
                    />
                )}
            </AnimatePresence> */}
        </div>
    );
}
