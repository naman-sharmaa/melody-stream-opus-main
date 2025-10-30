import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { MusicPlayer } from "@/components/MusicPlayer";
import { PlaylistCard } from "@/components/PlaylistCard";
import { playlists } from "@/data/musicData";

const Radio = () => {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        
        <main className="flex-1 flex flex-col">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/50">
            <div className="flex h-14 sm:h-16 items-center px-4 sm:px-6 gap-4">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text">Resono</h1>
            </div>
          </header>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden pb-24 sm:pb-28 md:pb-32 px-4 sm:px-6">
            <section className="py-4 sm:py-6 md:py-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4 sm:mb-6 md:mb-8">Radio Stations</h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                {playlists.map((playlist) => (
                  <PlaylistCard
                    key={playlist.id}
                    name={playlist.name}
                    description={playlist.description}
                    coverImage={playlist.coverImage}
                  />
                ))}
              </div>
            </section>
          </div>
        </main>

        {/* Music Player */}
        <MusicPlayer />
      </div>
    </SidebarProvider>
  );
};

export default Radio;
