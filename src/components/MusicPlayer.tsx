import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useMusicPlayer } from "@/contexts/MusicPlayerContext";
import { ShuffleIcon } from "./icons/ShuffleIcon";
import { RepeatIcon } from "./icons/RepeatIcon";
import { RepeatOneIcon } from "./icons/RepeatOneIcon";
import { cn } from "@/lib/utils";

export function MusicPlayer() {
  const { 
    currentSong, 
    isPlaying, 
    isShuffled,
    repeatMode,
    togglePlay, 
    playNext, 
    playPrevious,
    toggleShuffle,
    toggleRepeat
  } = useMusicPlayer();
  const [progress, setProgress] = useState(33);
  const [volume, setVolume] = useState(70);

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-border/50 z-50">
      <div className="container mx-auto px-2 sm:px-4 py-2 sm:py-3">
        <div className="grid grid-cols-[1fr_minmax(520px,900px)_1fr] items-center gap-2 sm:gap-4">
          {/* Current Song Info */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 max-w-[140px] sm:max-w-[200px]">
            <img
              src={currentSong.coverImage}
              alt={currentSong.title}
              className="h-10 w-10 sm:h-12 md:h-14 sm:w-12 md:w-14 rounded-lg object-cover flex-shrink-0"
            />
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs sm:text-sm font-medium text-foreground truncate">{currentSong.title}</span>
              <span className="text-[10px] sm:text-xs text-muted-foreground truncate">{currentSong.artist}</span>
            </div>
            <Button variant="ghost" size="icon" className="h-7 w-7 sm:h-8 sm:w-8 ml-1 sm:ml-2 hidden sm:inline-flex flex-shrink-0">
              <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </div>

          {/* Playback Controls */}
          <div className="flex flex-col items-center gap-1 sm:gap-2 max-w-2xl w-full mx-auto col-start-2">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn(
                  "h-7 w-7 sm:h-8 sm:w-8 transition-colors",
                  isShuffled ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
                onClick={toggleShuffle}
              >
                <ShuffleIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-7 w-7 sm:h-8 sm:w-8" onClick={playPrevious}>
                <SkipBack className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Button>
              <Button
                variant="default"
                size="icon"
                className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-primary hover:bg-primary/90"
                onClick={togglePlay}
              >
                {isPlaying ? (
                <Pause className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                ) : (
                <Play className="h-4 w-4 sm:h-5 sm:w-5 fill-current ml-0.5" />
                )}
              </Button>
              <Button variant="ghost" size="icon" className="h-7 w-7 sm:h-8 sm:w-8" onClick={playNext}>
                <SkipForward className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn(
                  "h-7 w-7 sm:h-8 sm:w-8 transition-colors",
                  repeatMode !== 'none' ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
                onClick={toggleRepeat}
              >
                {repeatMode === 'one' ? (
                  <RepeatOneIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                ) : (
                  <RepeatIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                )}
              </Button>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 w-full">
              <span className="text-[10px] sm:text-xs text-muted-foreground hidden sm:inline">1:23</span>
              <Slider
                value={[progress]}
                onValueChange={(value) => setProgress(value[0])}
                max={100}
                step={1}
                className="flex-1 h-1.5"
              />
              <span className="text-[10px] sm:text-xs text-muted-foreground">{currentSong.duration}</span>
            </div>
          </div>

          {/* Volume Control - Hidden on mobile */}
          <div className="hidden lg:flex items-center gap-2 min-w-[140px] xl:min-w-[200px] justify-end">
            <Volume2 className="h-4 w-4 text-muted-foreground" />
            <Slider
              value={[volume]}
              onValueChange={(value) => setVolume(value[0])}
              max={100}
              step={1}
              className="w-20 xl:w-24 h-1.5"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
