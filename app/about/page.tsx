export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-3xl font-bold mb-4">About This Project</h1>

      <p className="text-sm opacity-80 leading-relaxed">
        This is a simplified streaming dashboard built using Next.js 14 App Router,
        TypeScript, Tailwind CSS, and data from the TMDB public API.
      </p>

      <p className="text-sm opacity-80 leading-relaxed mt-4">
        The goal of this project is to practice modern full-stack concepts including:
      </p>

      <ul className="text-sm opacity-80 list-disc ml-6 mt-3 space-y-1">
        <li>Server Components and server-side rendering</li>
        <li>Dynamic routing with app/movie/[id]</li>
        <li>Secure API integration using environment variables</li>
        <li>Image optimization using Next.js Image component</li>
        <li>Responsive UI with Tailwind</li>
      </ul>

      <p className="text-sm opacity-80 leading-relaxed mt-4">
        This project was completed as part of a Frontend Developer assignment and is not
        affiliated with Netflix, Hulu, or TMDB.
      </p>
    </div>
  );
}
