import { useMemo } from "react";
import { useMusicPlayer } from "@/contexts/MusicPlayerContext";
import { songs } from "@/data/musicData";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export function NowPlayingSidebar() {
  const { currentSong, playSong } = useMusicPlayer();

  const queue = useMemo(() => {
    if (!currentSong) return [] as typeof songs;
    const idx = songs.findIndex((s) => s.id === currentSong.id);
    if (idx === -1) return songs.slice(0, 6);
    const next = songs.slice(idx + 1).concat(songs.slice(0, idx));
    return next.slice(0, 8);
  }, [currentSong]);

  if (!currentSong) return null;

  return (
    <aside className="hidden xl:block fixed top-14 sm:top-16 bottom-16 right-0 w-[380px] border-l border-border/50 bg-background/80 backdrop-blur-md z-30">
      <div className="h-full overflow-y-auto overflow-x-hidden p-5 space-y-5 sidebar-scroll" style={{ overscrollBehavior: 'contain' }}>
        <div className="rounded-xl border border-border/50 p-4 bg-card/50">
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Now Playing</h3>
          <div className="flex items-center gap-5">
            <img
              src={currentSong.coverImage}
              alt={currentSong.title}
              className="h-28 w-28 rounded-xl object-cover shadow-md"
            />
            <div className="min-w-0">
              <p className="text-base font-semibold truncate">{currentSong.title}</p>
              <p className="text-sm text-muted-foreground truncate">{currentSong.artist}</p>
              <p className="text-xs text-muted-foreground truncate">{currentSong.album}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border/50 p-4 bg-card/30">
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Up Next</h3>
          <div className="space-y-2">
            {queue.map((s) => (
              <div key={s.id} className="group flex items-center gap-3 p-2 rounded-md hover:bg-muted/50">
                <img src={s.coverImage} alt={s.title} className="h-12 w-12 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{s.title}</p>
                  <p className="text-[11px] text-muted-foreground truncate">{s.artist}</p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => playSong(s)}>
                  <Play className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}


