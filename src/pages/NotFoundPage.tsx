import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-700">
        Error 404
      </p>
      <h1 className="text-4xl font-bold text-gray-900">Page not found</h1>
      <p className="mt-4 max-w-xl text-lg text-gray-600">
        The page you requested does not exist or may have moved.
      </p>
      <Link
        className="mt-8 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        to="/"
      >
        Return to home
      </Link>
    </main>
  );
}
