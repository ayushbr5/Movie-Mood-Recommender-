import { useState, useEffect } from 'react';
import axios from 'axios';
import { Movie } from '../types/movie';
import { TMDB_BASE_URL, TMDB_API_KEY } from '../utils/constants';

export const useMovies = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMoviesByMood = async (genres: number[]) => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch both movies and TV shows
      const [moviesResponse, tvResponse] = await Promise.all([
        axios.get(`${TMDB_BASE_URL}/discover/movie`, {
          params: {
            api_key: TMDB_API_KEY,
            with_genres: genres.join(','),
            sort_by: 'popularity.desc',
            page: 1,
          },
        }),
        axios.get(`${TMDB_BASE_URL}/discover/tv`, {
          params: {
            api_key: TMDB_API_KEY,
            with_genres: genres.join(','),
            sort_by: 'popularity.desc',
            page: 1,
          },
        }),
      ]);

      const movieResults = moviesResponse.data.results.map((movie: Movie) => ({
        ...movie,
        media_type: 'movie' as const,
      }));

      const tvResults = tvResponse.data.results.map((show: Movie) => ({
        ...show,
        media_type: 'tv' as const,
      }));

      const combinedResults = [...movieResults, ...tvResults]
        .sort(() => Math.random() - 0.5) // Shuffle for variety
        .slice(0, 20);

      setMovies(combinedResults);
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const searchMovies = async (query: string) => {
    if (!query.trim()) {
      setMovies([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`${TMDB_BASE_URL}/search/multi`, {
        params: {
          api_key: TMDB_API_KEY,
          query: query.trim(),
          page: 1,
        },
      });

      const results = response.data.results
        .filter((item: Movie) => item.media_type === 'movie' || item.media_type === 'tv')
        .slice(0, 20);

      setMovies(results);
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      console.error('Error searching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    movies,
    loading,
    error,
    fetchMoviesByMood,
    searchMovies,
  };
};