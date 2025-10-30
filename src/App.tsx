import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MusicPlayerProvider } from "./contexts/MusicPlayerContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AllPlaylists from "./pages/AllPlaylists";
import AllAlbums from "./pages/AllAlbums";
import AllSongs from "./pages/AllSongs";
import RecentlyAdded from "./pages/RecentlyAdded";
import Radio from "./pages/Radio";
import Artists from "./pages/Artists";
import ArtistDetails from "./pages/ArtistDetails";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <MusicPlayerProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/radio" element={<Radio />} />
            <Route path="/playlists" element={<AllPlaylists />} />
            <Route path="/albums" element={<AllAlbums />} />
            <Route path="/songs" element={<AllSongs />} />
            <Route path="/recently-added" element={<RecentlyAdded />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/artists/:artistId" element={<ArtistDetails />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </MusicPlayerProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
