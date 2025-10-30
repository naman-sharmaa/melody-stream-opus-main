import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { MusicPlayer } from "@/components/MusicPlayer";
import { NowPlayingSidebar } from "@/components/NowPlayingSidebar";
import { AlbumCard } from "@/components/AlbumCard";
import { SongRow } from "@/components/SongRow";
import { PlaylistCard } from "@/components/PlaylistCard";
import { albums, songs, playlists } from "@/data/musicData";
import { useNavigate } from "react-router-dom";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const recentlyAdded = albums.slice(0, 4);
  const topSongs = songs.slice(0, 5);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full overflow-x-hidden">
        <AppSidebar />
        
        <main className="flex-1 flex flex-col overflow-x-hidden xl:mr-[360px]">
          {/* Header */}
          <header className="fixed top-0 z-50 bg-background border-b border-border/50 header-offset">
            <div className="flex h-14 sm:h-16 items-center px-4 sm:px-6 gap-4">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text whitespace-nowrap">Resono</h1>
              <div className="flex-1 flex justify-center px-1 sm:px-2">
                <div className="relative w-full max-w-md -ml-10 sm:-ml-20 md:-ml-40">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="What do you want to play?"
                    className="w-full h-9 sm:h-10 rounded-full bg-muted/60 text-foreground placeholder:text-muted-foreground/70 border border-border/50 pl-9 pr-3 focus-visible:ring-0 focus:border-primary/60"
                    aria-label="Search"
                  />
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <div className="flex-1 flex overflow-hidden pt-14 sm:pt-16 pb-24 sm:pb-28 md:pb-32 border-r border-border/50">
            <div className="flex-1 overflow-y-auto overflow-x-hidden middle-scroll pr-2" style={{ overscrollBehavior: 'contain' }}>
              <div className="px-4 sm:px-6">
                {/* Featured Playlists */}
                <section className="py-4 sm:py-6 md:py-8">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground">Featured Playlists</h2>
                    <button 
                      onClick={() => navigate('/playlists')}
                      className="text-xs sm:text-sm text-primary hover:underline"
                    >
                      See All
                    </button>
                  </div>
                  <div className="overflow-x-auto overflow-y-hidden scrollbar-hide">
                    <div className="flex gap-2 sm:gap-3 pb-2">
                      {playlists.map((playlist) => (
                        <div key={playlist.id} className="flex-shrink-0">
                          <PlaylistCard
                            name={playlist.name}
                            description={playlist.description}
                            coverImage={playlist.coverImage}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Recently Added */}
                <section className="py-4 sm:py-6">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground">Recently Added</h2>
                    <button 
                      onClick={() => navigate('/recently-added')}
                      className="text-xs sm:text-sm text-primary hover:underline"
                    >
                      See All
                    </button>
                  </div>
                  <div className="overflow-x-auto overflow-y-hidden scrollbar-hide">
                    <div className="flex gap-2 sm:gap-3 pb-2">
                      {albums.map((album) => (
                        <div key={album.id} className="flex-shrink-0 w-28 sm:w-32 md:w-36">
                          <AlbumCard
                            title={album.title}
                            artist={album.artist}
                            coverImage={album.coverImage}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Top Songs */}
                <section className="py-4 sm:py-6">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground">Top Songs</h2>
                    <button 
                      onClick={() => navigate('/songs')}
                      className="text-xs sm:text-sm text-primary hover:underline"
                    >
                      See All
                    </button>
                  </div>
                  <div className="glass rounded-xl p-2 sm:p-4">
                    {topSongs.map((song, index) => (
                      <SongRow key={song.id} song={song} index={index} />
                    ))}
                  </div>
                </section>

                {/* All Albums */}
                <section className="py-4 sm:py-6">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground">All Albums</h2>
                    <button 
                      onClick={() => navigate('/albums')}
                      className="text-xs sm:text-sm text-primary hover:underline"
                    >
                      See All
                    </button>
                  </div>
                  <div className="overflow-x-auto overflow-y-hidden scrollbar-hide">
                    <div className="flex gap-2 sm:gap-3 pb-2">
                      {albums.map((album) => (
                        <div key={album.id} className="flex-shrink-0 w-28 sm:w-32 md:w-36">
                          <AlbumCard
                            title={album.title}
                            artist={album.artist}
                            coverImage={album.coverImage}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>

        {/* Right Now Playing Sidebar */}
        <NowPlayingSidebar />

        {/* Music Player */}
        <MusicPlayer />
      </div>
    </SidebarProvider>
  );
};

export default Index;
