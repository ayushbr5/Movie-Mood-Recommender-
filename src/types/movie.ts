export interface Movie {
  id: number;
  title: string;
  name?: string; // For TV shows
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  first_air_date?: string; // For TV shows
  vote_average: number;
  genre_ids: number[];
  media_type?: 'movie' | 'tv';
}

export interface UserRating {
  movieId: number;
  rating: number;
  timestamp: number;
}

export interface WatchlistItem {
  movie: Movie;
  addedAt: number;
}

export interface Mood {
  id: string;
  name: string;
  emoji: string;
  description: string;
  genres: number[];
  keywords?: string[];
}