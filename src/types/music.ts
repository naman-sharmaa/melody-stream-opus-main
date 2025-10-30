export interface Artist {
  id: string;
  name: string;
  coverImage: string;
  bio?: string;
  genres?: string[];
  monthlyListeners?: number;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverImage: string;
  audioUrl?: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  coverImage: string;
  songs: Song[];
  year: number;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  songs: Song[];
}
