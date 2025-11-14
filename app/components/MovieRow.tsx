"use client";

import { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";

export default function MovieRow({
  movies,
  categoryTitle,
}: {
  movies: Movie[];
  categoryTitle: string;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold px-2 hover:text-red-400 transition-colors">
        {categoryTitle}
      </h2>

      <div
        className="flex gap-4 overflow-x-auto scrollbar-hide py-4 px-2 scroll-smooth"
        role="list"
        aria-label={categoryTitle}
      >
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </section>
  );
}
