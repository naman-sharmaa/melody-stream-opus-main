import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMusicPlayer } from "@/contexts/MusicPlayerContext";
import { playlists as playlistsData } from "@/data/musicData";

interface PlaylistCardProps {
  name: string;
  description: string;
  coverImage: string;
}

export function PlaylistCard({ name, description, coverImage }: PlaylistCardProps) {
  const { playSong } = useMusicPlayer();
  
  const handlePlay = () => {
    // Find the playlist and play its first song
    const playlist = playlistsData.find(p => p.name === name);
    if (playlist && playlist.songs.length > 0) {
      playSong(playlist.songs[0]);
    }
  };
  return (
    <div className="group relative cursor-pointer transition-all duration-300 hover:scale-[1.02] flex-shrink-0 w-32 sm:w-40 md:w-48">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-card">
        <img
          src={coverImage}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        {/* Play Button */}
        <Button
          variant="default"
          size="icon"
          className="absolute bottom-2.5 right-2.5 h-9 w-9 rounded-full bg-primary hover:bg-primary/90 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-lg"
          onClick={handlePlay}
        >
          <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
        </Button>
      </div>
      
      <div className="mt-1.5 space-y-0.5">
        <h3 className="font-semibold text-[12px] text-foreground truncate">{name}</h3>
        <p className="text-[10px] text-muted-foreground line-clamp-2">{description}</p>
      </div>
    </div>
  );
}
