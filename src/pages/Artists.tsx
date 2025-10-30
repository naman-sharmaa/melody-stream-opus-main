import { useState, useEffect } from "react";
import { ArtistCard } from "@/components/ArtistCard";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMusicPlayer } from "@/contexts/MusicPlayerContext";
import { getMultipleArtists, getArtistData, SpotifyArtist } from "@/lib/spotify";
import { Loader2 } from "lucide-react";

// Sample artist IDs from Spotify (you can customize these)
const INITIAL_ARTIST_IDS = [
  "1Xyo4u8uXC1ZmMpatF05PJ", // The Weeknd
  "06HL4z0CvFAxyc27GXpf02", // Taylor Swift
  "3TVXtAsR1Inumwj472S9r4", // Drake
  "246dkjvS1zLTtiykXe5h60", // Post Malone
  "1uNFoZAHBGtllmzznpCI3s", // Justin Bieber
  "66CXWjxzNUsdJxJ2JdwvnR", // Ariana Grande
  "6eUKZXaKkcviH0Ku9w2n3V", // Ed Sheeran
  "0Y5tJX1MQlPlqiwlOH1tJY", // Travis Scott
  "6M2wZ9GZgrQXHCFfjv46we", // Dua Lipa
  "7dGJo4pcD2V6oG8kP0tJRR", // Eminem
  "4q3ewBCX7sLwd24euuV69X", // Bad Bunny
  "4O15NlyKLIASxsJ0PrXPfz"  // Lil Uzi Vert
];

// Related artists by genre mapping
const GENRE_RELATED_ARTISTS: { [key: string]: string[] } = {
  "pop": ["1uNFoZAHBGtllmzznpCI3s", "66CXWjxzNUsdJxJ2JdwvnR", "6eUKZXaKkcviH0Ku9w2n3V"],
  "hip hop": ["3TVXtAsR1Inumwj472S9r4", "7dGJo4pcD2V6oG8kP0tJRR", "4O15NlyKLIASxsJ0PrXPfz"],
  "r&b": ["1Xyo4u8uXC1ZmMpatF05PJ", "246dkjvS1zLTtiykXe5h60"],
  "rap": ["0Y5tJX1MQlPlqiwlOH1tJY", "4q3ewBCX7sLwd24euuV69X"],
};

export default function Artists() {
  const { followedArtists } = useMusicPlayer();
  const [displayedArtists, setDisplayedArtists] = useState<SpotifyArtist[]>([]);
  const [followedSpotifyArtists, setFollowedSpotifyArtists] = useState<SpotifyArtist[]>([]);
  const [processedArtists, setProcessedArtists] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize with first 12 artists from Spotify with retry logic
  useEffect(() => {
    let retryCount = 0;
    const maxRetries = 3;
    
    async function fetchInitialArtists() {
      try {
        setIsLoading(true);
        setError(null);
        const spotifyArtists = await getMultipleArtists(INITIAL_ARTIST_IDS);
        setDisplayedArtists(spotifyArtists);
        setProcessedArtists(new Set(spotifyArtists.map(a => a.id)));
      } catch (err) {
        console.error('Error fetching artists:', err);
        if (retryCount < maxRetries) {
          retryCount++;
          console.log(`Retrying... Attempt ${retryCount} of ${maxRetries}`);
          setTimeout(fetchInitialArtists, 1000 * retryCount); // Exponential backoff
          return;
        }
        setError(err instanceof Error ? err.message : 'Failed to fetch artists. Please refresh the page.');
      } finally {
        if (retryCount >= maxRetries) {
          setIsLoading(false);
        }
      }
    }

    fetchInitialArtists();
  }, []);

  // Load followed artists from Spotify
  useEffect(() => {
    async function fetchFollowedArtists() {
      if (followedArtists.length === 0) return;
      
      try {
        const artists = await getMultipleArtists(followedArtists);
        setFollowedSpotifyArtists(artists);
      } catch (err) {
        console.error("Failed to fetch followed artists:", err);
      }
    }
    
    fetchFollowedArtists();
  }, [followedArtists]);

  // Find related artists when following a new artist
  const findRelatedArtists = async (baseArtist: SpotifyArtist): Promise<SpotifyArtist[]> => {
    // Find matching genre category
    const matchingGenre = Object.keys(GENRE_RELATED_ARTISTS).find(genre => 
      baseArtist.genres.some(artistGenre => 
        artistGenre.toLowerCase().includes(genre.toLowerCase())
      )
    );

    if (!matchingGenre) return [];

    const relatedIds = GENRE_RELATED_ARTISTS[matchingGenre].filter(id => 
      !processedArtists.has(id) && id !== baseArtist.id
    ).slice(0, 6);

    if (relatedIds.length === 0) return [];

    try {
      return await getMultipleArtists(relatedIds);
    } catch (err) {
      console.error("Failed to fetch related artists:", err);
      return [];
    }
  };

  // Add related artists when following a new artist
  useEffect(() => {
    async function addRelatedArtists() {
      if (followedArtists.length > 0) {
        const lastFollowedId = followedArtists[followedArtists.length - 1];
        try {
          const artist = await getArtistData(lastFollowedId);
          const relatedArtists = await findRelatedArtists(artist);
          
          if (relatedArtists.length > 0) {
            setDisplayedArtists(prev => [...prev, ...relatedArtists]);
            setProcessedArtists(prev => {
              const newSet = new Set(prev);
              relatedArtists.forEach(artist => newSet.add(artist.id));
              return newSet;
            });
          }
        } catch (err) {
          console.error("Error fetching artist data:", err);
        }
      }
    }

    addRelatedArtists();
  }, [followedArtists]);

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <ScrollArea className="flex-1 overflow-y-auto overflow-x-hidden pt-14 sm:pt-16 pb-24 sm:pb-28 md:pb-32 middle-scroll">
      <div className="px-4 sm:px-6">
        {/* Followed Artists Section */}
        {followedSpotifyArtists.length > 0 && (
          <section className="py-4 sm:py-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8">
              Artists You Follow
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
              {followedSpotifyArtists.map((artist) => (
                <ArtistCard 
                  key={artist.id} 
                  artist={{
                    id: artist.id,
                    name: artist.name,
                    coverImage: artist.images[0]?.url || '',
                    genres: artist.genres
                  }}
                  showFollowButton={false} 
                />
              ))}
            </div>
          </section>
        )}

        {/* Popular Artists Section */}
        <section className="py-4 sm:py-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8">
            Popular Artists
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
            {displayedArtists.map((artist) => (
              <ArtistCard 
                key={artist.id} 
                artist={{
                  id: artist.id,
                  name: artist.name,
                  coverImage: artist.images[0]?.url || '',
                  genres: artist.genres
                }}
              />
            ))}
          </div>
        </section>
      </div>
    </ScrollArea>
  );
}