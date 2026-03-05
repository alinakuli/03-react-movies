import { StrictMode} from 'react'
import './App.module.css'
//import components
import SearchBar from '../SearchBar/SearchBar'

export default function App() {

  return (
    <StrictMode>
      <SearchBar />
      {/* <Loader />
      <ErrorMessage />
      <MovieGrid />
      <MovieModal /> */}
      
    </StrictMode>
  )
}
