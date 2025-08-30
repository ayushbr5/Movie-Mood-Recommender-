import React from 'react';
import { Star, Plus, Check, Heart } from 'lucide-react';
import { Movie } from '../types/movie';
import { TMDB_IMAGE_BASE_URL } from '../utils/constants';

interface MovieCardProps {
  movie: Movie;
  isInWatchlist: boolean;
  userRating?: number;
  onAddToWatchlist: (movie: Movie) => void;
  onRemoveFromWatchlist: (movieId: number) => void;
  onRate: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  isInWatchlist,
  userRating,
  onAddToWatchlist,
  onRemoveFromWatchlist,
  onRate,
}) => {
  const title = movie.title || movie.name || 'Unknown Title';
  const releaseDate = movie.release_date || movie.first_air_date || '';
  const year = releaseDate ? new Date(releaseDate).getFullYear() : '';
  const posterUrl = movie.poster_path 
    ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
    : 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop';

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-red-500/10 transition-all duration-300 hover:scale-105 group">
      <div className="relative">
        <img
          src={posterUrl}
          alt={title}
          className="w-full h-80 object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={() => onRate(movie)}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
          >
            <Star className="w-4 h-4" />
            Rate
          </button>
        </div>
        {userRating && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-black px-2 py-1 rounded-lg text-sm font-bold flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            {userRating}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2">{title}</h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-3">{movie.overview}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm">
            <span className="text-gray-300">{year}</span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-gray-300">{movie.vote_average.toFixed(1)}</span>
            </div>
          </div>
          <button
            onClick={() => isInWatchlist ? onRemoveFromWatchlist(movie.id) : onAddToWatchlist(movie)}
            className={`p-2 rounded-lg transition-all duration-200 ${
              isInWatchlist
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white'
            }`}
          >
            {isInWatchlist ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};