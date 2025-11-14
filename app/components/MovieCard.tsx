"use client";

import Image from "next/image";
import Link from "next/link";
import { Movie } from "@/types/movie";
import { tmdbImage } from "@/lib/tmdb";

export default function MovieCard({ movie }: { movie: Movie }) {
  const poster = tmdbImage(movie.poster_path, "w300");

  return (
    <Link href={`/movie/${movie.id}`} className="group min-w-[150px]">
      <div className="relative w-[150px] h-[225px] rounded-xl overflow-hidden bg-gray-800">
        {poster ? (
          <Image
            src={poster}
            alt={movie.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="150px"
          />
        ) : (
          <div className="w-full h-full bg-gray-700" />
        )}
      </div>

      <p className="mt-2 text-sm line-clamp-1 text-center opacity-90 group-hover:opacity-100">
        {movie.title}
      </p>
    </Link>
  );
}
