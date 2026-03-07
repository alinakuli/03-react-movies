import { StrictMode, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import './App.module.css'
//import components
import SearchBar from '../SearchBar/SearchBar'
import fetchMovies from '../../services/movieService'
import MovieGrid from '../MovieGrid/MovieGrid'
import Loader from '../Loader/Loader'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import MovieModal from '../MovieModal/MovieModal'
//import types
import type { Movie } from '../../types/movie'

export default function App() {
  const noResults = () => toast('No movies found for your request.');

  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onSubmit = async (query: string) => {
    setIsLoading(true);
    setIsError(false);
    
    try {
      const movies = await fetchMovies(query);
      if (movies.length === 0) {
        noResults();
        return;
      }
      setMovies(movies);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }

  const onSelect = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  }

  const onClose = () => {
    setSelectedMovie(null);
    setIsModalOpen(false);
  }

  return (
    <StrictMode>
      <SearchBar onSubmit={onSubmit} />
      {isError && <ErrorMessage />}
      {isLoading && <Loader />}
      {movies.length > 0 ? <MovieGrid movies={movies} onSelect={onSelect} /> : null}
      <Toaster />
      {isModalOpen && selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={onClose} />
      )}
    </StrictMode>
  )
}
