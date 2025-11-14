import Image from "next/image";
import { Movie } from "@/types/movie";
import { tmdbImage } from "@/lib/tmdb";

export default function HeroBanner({ movie }: { movie: Movie }) {
  const backdrop = tmdbImage(movie.backdrop_path || movie.poster_path, "w1280");

  return (
    <section className="relative h-[45vh] sm:h-[60hv] lg:h-[70vh] rounded-xl overflow-hidden">
      { backdrop? (
        <Image
          src={backdrop}
          alt={movie.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      ) : (
        <div className="w-full h-full bg-gray-800" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"/>

      <div className="absolute bottom-10 left-10 max-w-xl">
        <h1 className="text-2xl sm:text-5xl  font-bold drop-shadow-md">{movie.title}</h1>
        <p className="mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base opacity-90 line-clamp-3">{movie.overview}</p>
      </div>
    </section>
  );
}
