import { Mood } from '../types/movie';

export const TMDB_API_KEY = 'bae878ddfdb3492e17b5df3d9415e76c';
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export const MOODS: Mood[] = [
  {
    id: 'happy',
    name: 'Happy',
    emoji: '😊',
    description: 'Light-hearted and uplifting',
    genres: [35, 10751, 16], // Comedy, Family, Animation
  },
  {
    id: 'sad',
    name: 'Sad',
    emoji: '😢',
    description: 'Emotional and touching',
    genres: [18, 10749], // Drama, Romance
  },
  {
    id: 'excited',
    name: 'Excited',
    emoji: '🤩',
    description: 'Action-packed and thrilling',
    genres: [28, 12, 878], // Action, Adventure, Sci-Fi
  },
  {
    id: 'relaxed',
    name: 'Relaxed',
    emoji: '😌',
    description: 'Calm and peaceful',
    genres: [99, 10402], // Documentary, Music
  },
  {
    id: 'scared',
    name: 'Scared',
    emoji: '😱',
    description: 'Horror and suspense',
    genres: [27, 53], // Horror, Thriller
  },
  {
    id: 'romantic',
    name: 'Romantic',
    emoji: '💕',
    description: 'Love and relationships',
    genres: [10749, 35], // Romance, Comedy
  },
  {
    id: 'adventurous',
    name: 'Adventurous',
    emoji: '🗺️',
    description: 'Epic journeys and quests',
    genres: [12, 14], // Adventure, Fantasy
  },
  {
    id: 'nostalgic',
    name: 'Nostalgic',
    emoji: '📼',
    description: 'Classic and retro vibes',
    genres: [36, 10752], // History, War
  },
];

export const GENRE_MAP: { [key: number]: string } = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Science Fiction',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};