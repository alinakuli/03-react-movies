import axios from "axios";
import type { Movie } from "../types/movie.ts";

export default function fetchMovies(query: string): Promise<Movie[]> {
    return axios.get(`https://api.example.com/movies?q=${query}`).then(response => response.data);
}
