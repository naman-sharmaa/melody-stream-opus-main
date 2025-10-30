import { useParams, useNavigate } from "react-router-dom";
import { ScrollArea } from "@/components/ui/scroll-area";
import { artists, songs, albums } from "@/data/musicData";
import { SongRow } from "@/components/SongRow";
import { AlbumCard } from "@/components/AlbumCard";
import { Button } from "@/components/ui/button";
import { useMusicPlayer } from "@/contexts/MusicPlayerContext";
import { UserPlus2, UserMinus2, ArrowLeft } from "lucide-react";
import { formatNumber } from "@/lib/utils";

export default function ArtistDetails() {
  const { artistId } = useParams();
  const navigate = useNavigate();
  const { followedArtists, followArtist, unfollowArtist } = useMusicPlayer();

  const artist = artists.find(a => a.id === artistId);
  if (!artist) return <div>Artist not found</div>;

  const isFollowing = followedArtists.includes(artist.id);
  const artistSongs = songs.filter(song => song.artist === artist.name);
  const artistAlbums = albums.filter(album => album.artist === artist.name);

  const handleFollowClick = () => {
    if (isFollowing) {
      unfollowArtist(artist.id);
    } else {
      followArtist(artist.id);
    }
  };

  return (
    <ScrollArea className="flex-1 overflow-y-auto overflow-x-hidden pt-14 sm:pt-16 pb-24 sm:pb-28 md:pb-32 middle-scroll">
      <div className="px-4 sm:px-6">
        {/* Header with back button */}
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          onClick={() => navigate('/artists')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Artists
        </Button>

        {/* Artist Header */}
        <div className="flex items-center gap-6 mb-8">
          <img
            src={artist.coverImage}
            alt={artist.name}
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover"
          />
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              {artist.name}
            </h1>
            <p className="text-sm text-muted-foreground">
              {formatNumber(artist.monthlyListeners || 0)} monthly listeners
            </p>
            <Button
              variant={isFollowing ? "secondary" : "default"}
              size="sm"
              onClick={handleFollowClick}
              className="mt-2"
            >
              {isFollowing ? (
                <>
                  <UserMinus2 className="h-4 w-4 mr-2" />
                  Unfollow
                </>
              ) : (
                <>
                  <UserPlus2 className="h-4 w-4 mr-2" />
                  Follow
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Top Songs Section */}
        <section className="py-4 sm:py-6">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
            Popular
          </h2>
          <div className="space-y-1">
            {artistSongs.slice(0, 5).map((song, index) => (
              <SongRow key={song.id} song={song} index={index} />
            ))}
          </div>
        </section>

        {/* Albums Section */}
        <section className="py-4 sm:py-6">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
            Albums
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {artistAlbums.map((album) => (
              <AlbumCard
                key={album.id}
                title={album.title}
                artist={album.artist}
                coverImage={album.coverImage}
              />
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="py-4 sm:py-6">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
            About
          </h2>
          <p className="text-muted-foreground">{artist.bio}</p>
          {artist.genres && (
            <div className="mt-4">
              <h3 className="text-sm font-semibold mb-2">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {artist.genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 rounded-full bg-muted text-xs"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </ScrollArea>
  );
}