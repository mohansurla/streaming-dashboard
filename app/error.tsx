"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-4">
      <h1 className="text-3xl font-bold mb-4"></h1>

      <p className="text-sm opacity-80 max-w-md">
        An unexpected error occurred while loading the page.
      </p>

      <button
        onClick={() => reset()}
        className="mt-6 bg-white text-black px-5 py-2 rounded-lg hover:bg-gray-200 transition"
      >
        Try Again
      </button>
    </div>
  );
}
