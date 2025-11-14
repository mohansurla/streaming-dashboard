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
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">{categoryTitle}</h2>

      <div className="flex gap-4 overflow-x-auto scrollbar-hide py-2">
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}
