"use client";

import Image from "next/image";
import Link from "next/link";
import { Movie } from "@/types/movie";
import { tmdbImage } from "@/lib/tmdb";

export default function MovieCard({ movie }: { movie: Movie }) {
  const poster = tmdbImage(movie.poster_path, "w300");

  return (
    <Link 
      href={`/movie/${movie.id}`} 
      role="listitem" 
      className="group min-w-[150px] cursor-pointer"
      >
        <div className="relative w-[150px] h-[225px] rounded-xl overflow-hidden bg-gray-800 shadow-md shadow-black/30 transition-shadow group-hover:shadow-xl group-hover:shadow-black/60">
          {poster ? (
            <Image
              src={poster}
              alt={movie.title}
              fill
              loading="lazy"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              
            />
          ) : (
            <div className="w-full h-full bg-gray-700" />
          )}
        </div>

        <p className="mt-2 text-sm line-clamp-1 text-center opacity-90 group-hover:opacity-100 transition-opacity">
          {movie.title}
        </p>
      </Link>
  );
}
