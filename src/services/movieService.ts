import axios from "axios";
import type { Movie } from "../types/movie.ts";

interface FetchMoviesResponse {
    results: Movie[];
    total_pages: number;
}

export default async function fetchMovies(query: string, page: number = 1): Promise<FetchMoviesResponse> {
    console.log("text");
    
    const response = await axios.get<FetchMoviesResponse>(
        `https://api.themoviedb.org/3/search/movie`,
        {
            params: {
                query,
                page
            },
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
            }
        }
    );
    return response.data;
}
