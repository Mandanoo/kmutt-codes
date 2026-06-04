import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-gray-200">404</h1>
        <p className="text-lg font-semibold text-gray-700 mt-2">Page not found</p>
        <p className="text-sm text-gray-400 mt-1">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/login"
          className="inline-block mt-6 text-sm text-blue-600 hover:underline font-medium"
        >
          Back to login
        </Link>
      </div>
    </div>
  );
}
