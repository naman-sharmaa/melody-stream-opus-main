import { Play, Heart, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Song } from "@/types/music";
import { useMusicPlayer } from "@/contexts/MusicPlayerContext";

interface SongRowProps {
  song: Song;
  index: number;
}

export function SongRow({ song, index }: SongRowProps) {
  const { playSong } = useMusicPlayer();
  return (
    <div className="group flex items-center gap-2 sm:gap-2.5 px-2 sm:px-2.5 py-1.5 rounded-md hover:bg-muted/50 transition-colors cursor-pointer">
      <div className="w-6 sm:w-6 text-center flex-shrink-0">
        <span className="text-xs sm:text-sm text-muted-foreground group-hover:hidden">{index + 1}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 sm:h-8 sm:w-8 hidden group-hover:inline-flex"
          onClick={() => playSong(song)}
        >
          <Play className="h-3 w-3 sm:h-4 sm:w-4 fill-current" />
        </Button>
      </div>
      
      <img
        src={song.coverImage}
        alt={song.title}
        className="h-8 w-8 sm:h-9 sm:w-9 rounded-md object-cover flex-shrink-0"
      />
      
      <div className="flex-1 min-w-0">
        <p className="text-[12px] sm:text-[12px] font-medium text-foreground truncate">{song.title}</p>
        <p className="text-[10px] sm:text-[10px] text-muted-foreground truncate">{song.artist}</p>
      </div>
      
      <div className="hidden md:block flex-1 min-w-0">
        <p className="text-[11px] text-muted-foreground truncate">{song.album}</p>
      </div>
      
      <div className="flex items-center gap-1 sm:gap-2">
        <Button variant="ghost" size="icon" className="h-6 w-6 sm:h-6 sm:w-6 opacity-0 group-hover:opacity-100 hidden sm:inline-flex">
          <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
        </Button>
        <span className="text-[11px] sm:text-[12px] text-muted-foreground w-8 sm:w-10 text-right">{song.duration}</span>
        <Button variant="ghost" size="icon" className="h-6 w-6 sm:h-6 sm:w-6 opacity-0 group-hover:opacity-100 hidden sm:inline-flex">
          <MoreHorizontal className="h-3 w-3 sm:h-4 sm:w-4" />
        </Button>
      </div>
    </div>
  );
}
