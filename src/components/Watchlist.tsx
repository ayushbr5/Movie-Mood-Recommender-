import React from 'react';
import { Trash2, Star } from 'lucide-react';
import { WatchlistItem, UserRating } from '../types/movie';
import { TMDB_IMAGE_BASE_URL } from '../utils/constants';

interface WatchlistProps {
  watchlist: WatchlistItem[];
  ratings: UserRating[];
  onRemoveFromWatchlist: (movieId: number) => void;
  onRate: (movie: any) => void;
}

export const Watchlist: React.FC<WatchlistProps> = ({
  watchlist,
  ratings,
  onRemoveFromWatchlist,
  onRate,
}) => {
  if (watchlist.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg">Your watchlist is empty</div>
        <div className="text-gray-500 text-sm mt-2">Add movies from your mood recommendations!</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {watchlist.map((item) => {
        const movie = item.movie;
        const title = movie.title || movie.name || 'Unknown Title';
        const posterUrl = movie.poster_path 
          ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
          : 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop';
        const userRating = ratings.find(rating => rating.movieId === movie.id)?.rating;

        return (
          <div key={movie.id} className="bg-gray-800 rounded-xl p-4 flex gap-4 hover:bg-gray-750 transition-colors duration-200">
            <img
              src={posterUrl}
              alt={title}
              className="w-16 h-24 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="text-white font-semibold text-lg mb-1">{title}</h3>
              <p className="text-gray-400 text-sm mb-2 line-clamp-2">{movie.overview}</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-gray-300 text-sm">{movie.vote_average.toFixed(1)}</span>
                </div>
                {userRating && (
                  <div className="flex items-center gap-1">
                    <span className="text-gray-400 text-sm">Your rating:</span>
                    <span className="text-yellow-500 text-sm font-semibold">{userRating}/5</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => onRate(movie)}
                className="p-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors duration-200"
              >
                <Star className="w-4 h-4" />
              </button>
              <button
                onClick={() => onRemoveFromWatchlist(movie.id)}
                className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};