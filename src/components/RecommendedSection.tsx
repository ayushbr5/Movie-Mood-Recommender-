import React from 'react';
import { Sparkles } from 'lucide-react';
import { Movie, UserRating } from '../types/movie';
import { MovieGrid } from './MovieGrid';

interface RecommendedSectionProps {
  recommendations: Movie[];
  watchlist: any[];
  ratings: UserRating[];
  onAddToWatchlist: (movie: Movie) => void;
  onRemoveFromWatchlist: (movieId: number) => void;
  onRate: (movie: Movie) => void;
}

export const RecommendedSection: React.FC<RecommendedSectionProps> = ({
  recommendations,
  watchlist,
  ratings,
  onAddToWatchlist,
  onRemoveFromWatchlist,
  onRate,
}) => {
  if (recommendations.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-6 h-6 text-yellow-500" />
        <h2 className="text-2xl font-bold text-white">Recommended for You</h2>
      </div>
      <MovieGrid
        movies={recommendations}
        watchlist={watchlist}
        ratings={ratings}
        onAddToWatchlist={onAddToWatchlist}
        onRemoveFromWatchlist={onRemoveFromWatchlist}
        onRate={onRate}
      />
    </div>
  );
};