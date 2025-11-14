import { MovieListResponse, MovieDetail } from "@/types/movie";

const API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3";

export async function fetchPopularMovies(): Promise<MovieListResponse> {

  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`,{ next: { revalidate: 3600 } });
  if (!res.ok) throw new Error("Failed to fetch movies list");
  return res.json();
}


export async function fetchMovieById(id: string): Promise<MovieDetail> {

  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`,{ next: { revalidate: 3600 } });
  if (!res.ok) throw new Error("Failed to fetch movie");
  return res.json();

}


export function tmdbImage(path?: string | null, size = "w500") {

  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
  
}
