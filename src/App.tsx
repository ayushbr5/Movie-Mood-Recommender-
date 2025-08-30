import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MoodSelector } from './components/MoodSelector';
import { SearchBar } from './components/SearchBar';
import { MovieGrid } from './components/MovieGrid';
import { Watchlist } from './components/Watchlist';
import { RatingModal } from './components/RatingModal';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { RecommendedSection } from './components/RecommendedSection';
import { useMovies } from './hooks/useMovies';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Movie, Mood, UserRating, WatchlistItem } from './types/movie';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'watchlist'>('home');
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [watchlist, setWatchlist] = useLocalStorage<WatchlistItem[]>('movie-watchlist', []);
  const [ratings, setRatings] = useLocalStorage<UserRating[]>('movie-ratings', []);
  const [ratingModalMovie, setRatingModalMovie] = useState<Movie | null>(null);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);

  const { movies, loading, error, fetchMoviesByMood, searchMovies } = useMovies();

  // Generate recommendations based on user ratings
  useEffect(() => {
    if (ratings.length > 0) {
      const highRatedGenres = new Set<number>();
      
      ratings
        .filter(rating => rating.rating >= 4)
        .forEach(rating => {
          const watchlistItem = watchlist.find(item => item.movie.id === rating.movieId);
          if (watchlistItem) {
            watchlistItem.movie.genre_ids.forEach(genreId => highRatedGenres.add(genreId));
          }
        });

      if (highRatedGenres.size > 0) {
        fetchMoviesByMood(Array.from(highRatedGenres)).then(() => {
          // This will update the movies state, which we'll use for recommendations
        });
      }
    }
  }, [ratings, watchlist]);

  // Update recommendations when movies change and we have ratings
  useEffect(() => {
    if (ratings.length > 0 && movies.length > 0) {
      const ratedMovieIds = new Set(ratings.map(r => r.movieId));
      const newRecommendations = movies
        .filter(movie => !ratedMovieIds.has(movie.id))
        .slice(0, 8);
      setRecommendations(newRecommendations);
    }
  }, [movies, ratings]);

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);
    fetchMoviesByMood(mood.genres);
  };

  const handleAddToWatchlist = (movie: Movie) => {
    const newItem: WatchlistItem = {
      movie,
      addedAt: Date.now(),
    };
    setWatchlist(prev => [...prev, newItem]);
  };

  const handleRemoveFromWatchlist = (movieId: number) => {
    setWatchlist(prev => prev.filter(item => item.movie.id !== movieId));
  };

  const handleRate = (movieId: number, rating: number) => {
    const newRating: UserRating = {
      movieId,
      rating,
      timestamp: Date.now(),
    };
    setRatings(prev => {
      const existing = prev.findIndex(r => r.movieId === movieId);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = newRating;
        return updated;
      }
      return [...prev, newRating];
    });
  };

  const handleOpenRatingModal = (movie: Movie) => {
    setRatingModalMovie(movie);
  };

  const currentRating = ratingModalMovie 
    ? ratings.find(r => r.movieId === ratingModalMovie.id)?.rating
    : undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Header 
        currentView={currentView} 
        onViewChange={setCurrentView}
        watchlistCount={watchlist.length}
      />
      
      <main className="container mx-auto px-4 py-8">
        {currentView === 'home' ? (
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                Movie Mood 🎬
              </h1>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Discover your perfect movie or TV show based on your current mood. 
                Rate what you watch and get personalized recommendations.
              </p>
            </div>

            <MoodSelector selectedMood={selectedMood} onMoodSelect={handleMoodSelect} />
            <SearchBar onSearch={searchMovies} />

            {error && <ErrorMessage message={error} />}

            {loading && <LoadingSpinner />}

            {!loading && !error && (
              <>
                {recommendations.length > 0 && (
                  <RecommendedSection
                    recommendations={recommendations}
                    watchlist={watchlist}
                    ratings={ratings}
                    onAddToWatchlist={handleAddToWatchlist}
                    onRemoveFromWatchlist={handleRemoveFromWatchlist}
                    onRate={handleOpenRatingModal}
                  />
                )}

                {selectedMood && movies.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-6">
                      {selectedMood.emoji} {selectedMood.name} Movies & Shows
                    </h2>
                    <MovieGrid
                      movies={movies}
                      watchlist={watchlist}
                      ratings={ratings}
                      onAddToWatchlist={handleAddToWatchlist}
                      onRemoveFromWatchlist={handleRemoveFromWatchlist}
                      onRate={handleOpenRatingModal}
                    />
                  </div>
                )}
              </>
            )}
          </>
        ) : (
          <div>
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Your Watchlist</h2>
            <Watchlist
              watchlist={watchlist}
              ratings={ratings}
              onRemoveFromWatchlist={handleRemoveFromWatchlist}
              onRate={handleOpenRatingModal}
            />
          </div>
        )}
      </main>

      <RatingModal
        movie={ratingModalMovie}
        currentRating={currentRating}
        onRate={handleRate}
        onClose={() => setRatingModalMovie(null)}
      />
    </div>
  );
}

export default App;