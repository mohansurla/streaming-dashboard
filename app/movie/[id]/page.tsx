import Image from "next/image";
import { fetchMovieById, tmdbImage } from "@/lib/tmdb";
import { MovieDetail } from "@/types/movie";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: PageProps) {
  const { id } = await params;      

  const movie: MovieDetail = await fetchMovieById(id);

  const poster = tmdbImage(movie.poster_path, "w500");
  const backdrop = tmdbImage(movie.backdrop_path, "w1280");

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="relative h-[50vh] rounded-xl overflow-hidden mb-10">
        {backdrop ? (
          <Image
            src={backdrop}
            alt={movie.title}
            fill
            priority
            className="object-cover opacity-70"
            sizes="100vw"
          />
        ) : (
          <div className="w-full h-full bg-gray-800" />
        )}

        <div className="absolute inset-0 bg-black/50" />
        <h1 className="absolute bottom-6 left-6 text-4xl font-bold drop-shadow-lg">
          {movie.title}
        </h1>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        <div className="relative w-[250px] h-[375px] mx-auto md:mx-0 rounded-lg overflow-hidden bg-gray-800">
          {poster ? (
            <Image
              src={poster}
              alt={movie.title}
              fill
              sizes="250px"
              className="object-cover"
            />
          ) : null}
        </div>

        <div className="flex-1 space-y-4">
          <p className="text-sm opacity-80">{movie.overview}</p>

          <div className="space-y-1 text-sm">
            <div>
              <strong>Release:</strong> {movie.release_date ?? "Unknown"}
            </div>

            <div>
              <strong>Runtime:</strong>{" "}
              {movie.runtime ? `${movie.runtime} min` : "Unknown"}
            </div>

            <div>
              <strong>Genres:</strong>{" "}
              {movie.genres?.map((g) => g.name).join(", ") ?? "Unknown"}
            </div>

            <div>
              <strong>Rating:</strong>{" "}
              {movie.vote_average
                ? `${movie.vote_average.toFixed(1)} / 10`
                : "N/A"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
