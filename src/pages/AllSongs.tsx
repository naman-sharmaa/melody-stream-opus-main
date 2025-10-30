import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { MusicPlayer } from "@/components/MusicPlayer";
import { SongRow } from "@/components/SongRow";
import { songs } from "@/data/musicData";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const AllSongs = () => {
  const navigate = useNavigate();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        
        <main className="flex-1 flex flex-col">
          <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/50">
            <div className="flex h-14 sm:h-16 items-center px-4 sm:px-6 gap-2 sm:gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold gradient-text">All Songs</h1>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto pb-24 sm:pb-28 md:pb-32 px-4 sm:px-6">
            <section className="py-4 sm:py-6 md:py-8">
              <div className="glass rounded-xl p-2 sm:p-4">
                {songs.map((song, index) => (
                  <SongRow key={song.id} song={song} index={index} />
                ))}
              </div>
            </section>
          </div>
        </main>

        <MusicPlayer />
      </div>
    </SidebarProvider>
  );
};

export default AllSongs;
