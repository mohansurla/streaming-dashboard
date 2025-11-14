import { fetchPopularMovies } from "@/lib/tmdb";
import HeroBanner from "./components/HeroBanner";
import MovieRow from "./components/MovieRow";
import { Movie } from "@/types/movie";

export default async function HomePage() {
  //console.log("Fetching popular movies...");
  const popular = await fetchPopularMovies();
  //const upcoming = await fetchUpcomingMovies();
  // console.log("Fetched popular movies:", popular);
  const movies: Movie[] = popular.results

  
  const row1 = movies.slice(0, 10);
  const row2 = movies.slice(10, 20);

  return (
    <div className="max-w-6xl mx-auto px-4 pb-16">
      <HeroBanner movie={movies[0]} />

      <section className="space-y-10 mt-10">
        <MovieRow movies={row1} categoryTitle="Popular Now" />
        <MovieRow movies={row2} categoryTitle="Trending" />
      </section>
    </div>
  );
}
