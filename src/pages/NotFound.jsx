import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-5xl font-extrabold text-red-600">404</h1>
      <p className="mt-4 text-gray-600">Page not found.</p>
      <Link className="mt-6 text-indigo-600 underline" to="/">Go Home</Link>
    </div>
  );
}
