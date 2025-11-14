"use client";

export default function MovieDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <h1 className="text-3xl font-bold mb-4">Movie Not Available</h1>

      <p className="text-sm opacity-80 mb-6">
        We couldn’t load this movie’s details. It may have been removed or is
        temporarily unavailable.
      </p>

      <button
        onClick={() => reset()}
        className="bg-white text-black px-5 py-2 rounded-lg hover:bg-gray-200 transition"
      >
        Try Again
      </button>
    </div>
  );
}
