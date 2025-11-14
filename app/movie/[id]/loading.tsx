export default function MovieDetailLoading() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 animate-pulse">
      {/* Backdrop Skeleton */}
      <div className="h-[50vh] rounded-xl bg-gray-800 mb-10" />

      <div className="flex flex-col md:flex-row gap-10">
        {/* Poster Skeleton */}
        <div className="w-[250px] h-[375px] rounded-lg bg-gray-800" />

        {/* Content Skeleton */}
        <div className="flex-1 space-y-4">
          <div className="h-6 w-1/2 bg-gray-800 rounded" />
          <div className="h-4 w-full bg-gray-800 rounded" />
          <div className="h-4 w-5/6 bg-gray-800 rounded" />
          <div className="h-4 w-3/4 bg-gray-800 rounded" />
        </div>
      </div>
    </div>
  );
}
