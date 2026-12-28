import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-linear-to-br from-slate-100 via-blue-100 to-indigo-200 px-6">
      <div className="w-full max-w-2xl rounded-3xl border border-white/30 bg-white/80 p-10 text-center shadow-2xl backdrop-blur-xl">
        <h1 className="text-8xl font-extrabold text-blue-600">404</h1>

        <h2 className="mt-4 text-3xl font-bold text-slate-800">
          Oops! Page Not Found
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-lg text-slate-600">
          The page you're looking for doesn't exist or may have been moved.
          Don't worry, you can always return to the home page.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            🏠 Home
          </Link>

          <Link
            to="/all"
            className="rounded-xl border-2 border-blue-600 bg-white px-8 py-3 text-lg font-semibold text-blue-600 transition duration-300 hover:bg-blue-600 hover:text-white"
          >
            📋 All Todos
          </Link>
        </div>

        <div className="mt-10 text-7xl">🚧</div>
      </div>
    </div>
  );
};

export default NotFound;
