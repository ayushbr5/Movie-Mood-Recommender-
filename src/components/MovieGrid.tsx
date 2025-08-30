import React from 'react';
import { Movie, UserRating, WatchlistItem } from '../types/movie';
import { MovieCard } from './MovieCard';

interface MovieGridProps {
  movies: Movie[];
  watchlist: WatchlistItem[];
  ratings: UserRating[];
  onAddToWatchlist: (movie: Movie) => void;
  onRemoveFromWatchlist: (movieId: number) => void;
  onRate: (movie: Movie) => void;
}

export const MovieGrid: React.FC<MovieGridProps> = ({
  movies,
  watchlist,
  ratings,
  onAddToWatchlist,
  onRemoveFromWatchlist,
  onRate,
}) => {
  if (movies.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg">No movies found</div>
        <div className="text-gray-500 text-sm mt-2">Try selecting a different mood or search term</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {movies.map((movie) => {
        const isInWatchlist = watchlist.some(item => item.movie.id === movie.id);
        const userRating = ratings.find(rating => rating.movieId === movie.id)?.rating;

        return (
          <MovieCard
            key={movie.id}
            movie={movie}
            isInWatchlist={isInWatchlist}
            userRating={userRating}
            onAddToWatchlist={onAddToWatchlist}
            onRemoveFromWatchlist={onRemoveFromWatchlist}
            onRate={onRate}
          />
        );
      })}
    </div>
  );
};