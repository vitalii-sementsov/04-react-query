import axios from "axios";
import type { Movie } from "../types/movie";

interface MoviesResponse {
  results: Movie[];
  total_pages: number;
  page: number;
}

export default async function fetchMovies(
    search: string,
    page: number
): Promise<MoviesResponse> {
  const myToken = import.meta.env.VITE_TMDB_TOKEN;
  const config = {
    params: {
      query: search,
      page: page,
    },
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${myToken}`,
    },
  };

  const response = await axios.get<MoviesResponse>(
      `https://api.themoviedb.org/3/search/movie`,
      config
  );
  console.log(response.data);
  return response.data;
}
