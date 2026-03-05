import { StrictMode} from 'react'
import './App.module.css'
//import components
import SearchBar from '../SearchBar/SearchBar'
import fetchMovies from '../../services/movieService.ts'
//import libraries
import toast, { Toaster } from 'react-hot-toast'

export default function App() {
  const noResults = () => toast('No movies found for your request.');

  const onSubmit = (query: string) => {
    console.log(query);
    fetchMovies(query)
      .then(movies => {
        if (movies.length === 0) {
          noResults();
          return;
        }
      })
      .catch(error => {
        //handle error
      });
    //fetch movies based on query
    //if no results, call noResults()
  }

  return (
    <StrictMode>
      <SearchBar onSubmit={onSubmit}/>
      {/* <Loader />
      <ErrorMessage />
      <MovieGrid />
      <MovieModal /> */}
      <Toaster />
      
    </StrictMode>
  )
}
