import { Artist } from "@/types/music";
import { formatNumber, cn } from "@/lib/utils";
import { useMusicPlayer } from "@/contexts/MusicPlayerContext";
import { Button } from "@/components/ui/button";
import { UserPlus2, UserMinus2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ArtistCardProps {
  artist: Artist;
  className?: string;
  showFollowButton?: boolean;
}

export function ArtistCard({ artist, className, showFollowButton = true }: ArtistCardProps) {
  const navigate = useNavigate();
  const { followedArtists, followArtist, unfollowArtist } = useMusicPlayer();
  const isFollowing = followedArtists.includes(artist.id);

  const handleFollowClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFollowing) {
      unfollowArtist(artist.id);
    } else {
      followArtist(artist.id);
    }
  };

  const handleCardClick = () => {
    navigate(`/artists/${artist.id}`);
  };

  return (
    <div 
      className={cn("group cursor-pointer space-y-4", className)}
      onClick={handleCardClick}
    >
      <div className="relative aspect-square overflow-hidden rounded-full">
        <img
          src={artist.coverImage}
          alt={artist.name}
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 transition-opacity duration-300 group-hover:opacity-0" />
        {showFollowButton && (
          <Button
            variant={isFollowing ? "secondary" : "default"}
            size="sm"
            className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            onClick={handleFollowClick}
          >
            {isFollowing ? (
              <UserMinus2 className="h-4 w-4 mr-1" />
            ) : (
              <UserPlus2 className="h-4 w-4 mr-1" />
            )}
            {isFollowing ? "Unfollow" : "Follow"}
          </Button>
        )}
      </div>
      <div className="space-y-1 text-center">
        <h3 className="font-medium text-sm sm:text-base text-foreground group-hover:text-primary transition-colors">
          {artist.name}
        </h3>
        <p className="text-xs text-muted-foreground">
          {formatNumber(artist.monthlyListeners || 0)} monthly listeners
        </p>
      </div>
    </div>
  );
}