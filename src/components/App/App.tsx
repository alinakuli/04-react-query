import { StrictMode, useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import css from './App.module.css';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
//import components
import SearchBar from '../SearchBar/SearchBar'
import fetchMovies from '../../services/movieService'
import MovieGrid from '../MovieGrid/MovieGrid'
import Loader from '../Loader/Loader'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import MovieModal from '../MovieModal/MovieModal'
//import types
import type { Movie } from '../../types/movie'
import Pagination from '../Pagination/Pagination';

export default function App() {
  const noResults = () => toast('No movies found for your request.');

  // const [movies, setMovies] = useState<Movie[]>([]);
  // const [isLoading, setIsLoading] = useState(false);
  // const [isError, setIsError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const onSubmit = async (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }

  const { data, isLoading, isError, isSuccess } = useQuery(
    {
      queryKey: ['movies', searchQuery, currentPage],
      queryFn: () => fetchMovies(searchQuery, currentPage),
      enabled: searchQuery !== '',
      placeholderData: keepPreviousData,
    }
  );

  const movies = data?.results ?? [];
  const totalPages = data?.total_pages ?? 0;

  useEffect(() => {
    if (isSuccess && movies.length === 0) {
      noResults();
    }
  }, [isSuccess, movies.length]);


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
      {movies.length > 0 && (
        <Pagination 
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setCurrentPage(selected + 1)}
        forcePage={currentPage - 1}
        containerClassName={css.pagination}
        activeClassName={css.active}
        nextLabel="→"
        previousLabel="←"
      /> ) }
      {isError && <ErrorMessage />}
      {isLoading && <Loader />}
      {movies.length > 0 ? <MovieGrid movies={movies} onSelect={onSelect} /> : null}
      <Toaster />
      {isModalOpen && selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={onClose} />
      )}
       {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </StrictMode>
  );
}
