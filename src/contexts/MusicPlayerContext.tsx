import { createContext, useContext, useState, ReactNode } from "react";
import { Song } from "@/types/music";
import { songs } from "@/data/musicData";

interface MusicPlayerContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  isShuffled: boolean;
  repeatMode: 'none' | 'all' | 'one';
  followedArtists: string[];
  playSong: (song: Song) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrevious: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  followArtist: (artistId: string) => void;
  unfollowArtist: (artistId: string) => void;
}

const MusicPlayerContext = createContext<MusicPlayerContextType | undefined>(undefined);

export function MusicPlayerProvider({ children }: { children: ReactNode }) {
  const [currentSong, setCurrentSong] = useState<Song | null>(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState<'none' | 'all' | 'one'>('none');
  const [shuffledQueue, setShuffledQueue] = useState<Song[]>([]);
  const [followedArtists, setFollowedArtists] = useState<string[]>([]);

  // Initialize shuffled queue
  const shuffleQueue = () => {
    const shuffled = [...songs].sort(() => Math.random() - 0.5);
    setShuffledQueue(shuffled);
  };

  // Get current queue based on shuffle state
  const getCurrentQueue = () => isShuffled ? shuffledQueue : songs;

  const playSong = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleShuffle = () => {
    if (!isShuffled) {
      shuffleQueue();
    }
    setIsShuffled(!isShuffled);
  };

  const toggleRepeat = () => {
    const modes: ('none' | 'all' | 'one')[] = ['none', 'all', 'one'];
    const currentIndex = modes.indexOf(repeatMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setRepeatMode(modes[nextIndex]);
  };

  const playNext = () => {
    if (!currentSong) return;
    const queue = getCurrentQueue();
    const currentIndex = queue.findIndex(s => s.id === currentSong.id);
    
    if (repeatMode === 'one') {
      // Replay the same song
      playSong(currentSong);
      return;
    }

    const nextIndex = (currentIndex + 1) % queue.length;
    if (nextIndex === 0 && repeatMode === 'none') {
      setIsPlaying(false);
      return;
    }
    
    playSong(queue[nextIndex]);
  };

  const playPrevious = () => {
    if (!currentSong) return;
    const queue = getCurrentQueue();
    const currentIndex = queue.findIndex(s => s.id === currentSong.id);
    
    if (repeatMode === 'one') {
      // Replay the same song
      playSong(currentSong);
      return;
    }

    const prevIndex = currentIndex === 0 ? queue.length - 1 : currentIndex - 1;
    playSong(queue[prevIndex]);
  };

  const followArtist = (artistId: string) => {
    setFollowedArtists(prev => {
      if (prev.includes(artistId)) return prev;
      return [...prev, artistId];
    });
  };

  const unfollowArtist = (artistId: string) => {
    setFollowedArtists(prev => prev.filter(id => id !== artistId));
  };

  return (
    <MusicPlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        isShuffled,
        repeatMode,
        followedArtists,
        playSong,
        togglePlay,
        playNext,
        playPrevious,
        toggleShuffle,
        toggleRepeat,
        followArtist,
        unfollowArtist,
      }}
    >
      {children}
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);
  if (context === undefined) {
    throw new Error("useMusicPlayer must be used within a MusicPlayerProvider");
  }
  return context;
}
