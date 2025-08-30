import React, { useState } from 'react';
import { Star, X } from 'lucide-react';
import { Movie } from '../types/movie';
import { TMDB_IMAGE_BASE_URL } from '../utils/constants';

interface RatingModalProps {
  movie: Movie | null;
  currentRating?: number;
  onRate: (movieId: number, rating: number) => void;
  onClose: () => void;
}

export const RatingModal: React.FC<RatingModalProps> = ({
  movie,
  currentRating = 0,
  onRate,
  onClose,
}) => {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(currentRating);

  if (!movie) return null;

  const title = movie.title || movie.name || 'Unknown Title';
  const posterUrl = movie.poster_path 
    ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
    : 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop';

  const handleRate = (rating: number) => {
    setSelectedRating(rating);
    onRate(movie.id, rating);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-900 rounded-xl max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        
        <div className="flex gap-4 mb-6">
          <img
            src={posterUrl}
            alt={title}
            className="w-20 h-30 object-cover rounded-lg"
          />
          <div>
            <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
            <p className="text-gray-400 text-sm line-clamp-3">{movie.overview}</p>
          </div>
        </div>

        <div className="text-center">
          <h4 className="text-white text-lg mb-4">Rate this {movie.media_type === 'tv' ? 'show' : 'movie'}</h4>
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                onMouseEnter={() => setHoveredRating(rating)}
                onMouseLeave={() => setHoveredRating(0)}
                onClick={() => handleRate(rating)}
                className="transition-transform duration-200 hover:scale-110"
              >
                <Star
                  className={`w-8 h-8 ${
                    rating <= (hoveredRating || selectedRating)
                      ? 'text-yellow-500 fill-current'
                      : 'text-gray-600'
                  }`}
                />
              </button>
            ))}
          </div>
          {selectedRating > 0 && (
            <p className="text-gray-400 text-sm">
              Current rating: {selectedRating}/5 stars
            </p>
          )}
        </div>
      </div>
    </div>
  );
};