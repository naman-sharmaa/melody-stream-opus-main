import { Song, Album, Playlist, Artist } from "@/types/music";
import album1 from "@/assets/album-1.jpg";
import album2 from "@/assets/album-2.jpg";
import album3 from "@/assets/album-3.jpg";
import album4 from "@/assets/album-4.jpg";
import album5 from "@/assets/album-5.jpg";
import album6 from "@/assets/album-6.jpg";

export const songs: Song[] = [
  {
    id: "1",
    title: "Electric Dreams",
    artist: "Neon Pulse",
    album: "Future Waves",
    duration: "3:45",
    coverImage: album1,
  },
  {
    id: "2",
    title: "Cosmic Journey",
    artist: "Stellar Sounds",
    album: "Galactic Beats",
    duration: "4:20",
    coverImage: album2,
  },
  {
    id: "3",
    title: "Sunset Boulevard",
    artist: "Chill Vibes",
    album: "Golden Hour",
    duration: "3:15",
    coverImage: album3,
  },
  {
    id: "4",
    title: "Midnight Echo",
    artist: "Shadow Beats",
    album: "Dark Matter",
    duration: "4:05",
    coverImage: album4,
  },
  {
    id: "5",
    title: "Tropical Paradise",
    artist: "Island Rhythm",
    album: "Summer Dreams",
    duration: "3:30",
    coverImage: album5,
  },
  {
    id: "6",
    title: "Dreamy Nights",
    artist: "Luna Wave",
    album: "Pastel Skies",
    duration: "3:55",
    coverImage: album6,
  },
  {
    id: "7",
    title: "Digital Love",
    artist: "Neon Pulse",
    album: "Future Waves",
    duration: "3:40",
    coverImage: album1,
  },
  {
    id: "8",
    title: "Starlight",
    artist: "Stellar Sounds",
    album: "Galactic Beats",
    duration: "4:10",
    coverImage: album2,
  },
];

export const albums: Album[] = [
  {
    id: "1",
    title: "Future Waves",
    artist: "Neon Pulse",
    coverImage: album1,
    year: 2024,
    songs: songs.filter((s) => s.album === "Future Waves"),
  },
  {
    id: "2",
    title: "Galactic Beats",
    artist: "Stellar Sounds",
    coverImage: album2,
    year: 2024,
    songs: songs.filter((s) => s.album === "Galactic Beats"),
  },
  {
    id: "3",
    title: "Golden Hour",
    artist: "Chill Vibes",
    coverImage: album3,
    year: 2023,
    songs: songs.filter((s) => s.album === "Golden Hour"),
  },
  {
    id: "4",
    title: "Dark Matter",
    artist: "Shadow Beats",
    coverImage: album4,
    year: 2023,
    songs: songs.filter((s) => s.album === "Dark Matter"),
  },
  {
    id: "5",
    title: "Summer Dreams",
    artist: "Island Rhythm",
    coverImage: album5,
    year: 2024,
    songs: songs.filter((s) => s.album === "Summer Dreams"),
  },
  {
    id: "6",
    title: "Pastel Skies",
    artist: "Luna Wave",
    coverImage: album6,
    year: 2024,
    songs: songs.filter((s) => s.album === "Pastel Skies"),
  },
];

export const artists: Artist[] = [
  {
    id: "1",
    name: "Neon Pulse",
    coverImage: album1,
    bio: "Electronic music producer known for futuristic soundscapes and pulsating beats.",
    genres: ["Electronic", "Synthwave", "Future Bass"],
    monthlyListeners: 1200000
  },
  {
    id: "2",
    name: "Stellar Sounds",
    coverImage: album2,
    bio: "Ambient music collective creating cosmic journeys through sound.",
    genres: ["Ambient", "Space Music", "Electronic"],
    monthlyListeners: 800000
  },
  {
    id: "3",
    name: "Chill Vibes",
    coverImage: album3,
    bio: "Lo-fi producer bringing mellow beats and relaxing atmospheres.",
    genres: ["Lo-fi", "Chill", "Instrumental"],
    monthlyListeners: 1500000
  },
  {
    id: "4",
    name: "Shadow Beats",
    coverImage: album4,
    bio: "Dark electronic music producer specializing in atmospheric and moody compositions.",
    genres: ["Dark Electronic", "Ambient", "Experimental"],
    monthlyListeners: 600000
  },
  {
    id: "5",
    name: "Island Rhythm",
    coverImage: album5,
    bio: "Tropical house and electronic music producer bringing summer vibes year-round.",
    genres: ["Tropical House", "Electronic", "Dance"],
    monthlyListeners: 900000
  },
  {
    id: "6",
    name: "Luna Wave",
    coverImage: album6,
    bio: "Dream pop and ambient music creator crafting ethereal soundscapes.",
    genres: ["Dream Pop", "Ambient", "Electronic"],
    monthlyListeners: 700000
  }
];

export const playlists: Playlist[] = [
  {
    id: "1",
    name: "Chill Vibes",
    description: "Relax and unwind with these mellow tracks",
    coverImage: album3,
    songs: [songs[2], songs[4], songs[5]],
  },
  {
    id: "2",
    name: "Workout Hits",
    description: "High energy tracks to power your workout",
    coverImage: album1,
    songs: [songs[0], songs[6], songs[3]],
  },
  {
    id: "3",
    name: "Night Drive",
    description: "Perfect soundtrack for late night cruising",
    coverImage: album4,
    songs: [songs[3], songs[0], songs[1]],
  },
  {
    id: "4",
    name: "Summer Vibes",
    description: "Feel the sunshine with these summer anthems",
    coverImage: album5,
    songs: [songs[4], songs[2], songs[5]],
  },
  {
    id: "5",
    name: "Focus Flow",
    description: "Stay concentrated with ambient beats",
    coverImage: album6,
    songs: [songs[5], songs[2], songs[7]],
  },
  {
    id: "6",
    name: "Party Mix",
    description: "Get the party started with these bangers",
    coverImage: album2,
    songs: [songs[1], songs[7], songs[0]],
  },
];
