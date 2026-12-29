import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-12">
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl" />

      <div className="relative w-full max-w-2xl rounded-3xl border border-white/70 bg-white/90 p-8 text-center shadow-2xl shadow-blue-900/10 backdrop-blur-xl sm:p-12">
        {/* 404 illustration */}
        <div className="relative mx-auto mb-6 flex h-36 w-64 items-center justify-center">
          <span className="text-8xl font-black tracking-tighter text-blue-100 sm:text-9xl">
            404
          </span>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="rounded-2xl border border-blue-100 bg-white px-5 py-3 text-5xl shadow-xl">
              🔍
            </span>
          </div>
        </div>

        <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-xs font-bold tracking-widest text-blue-700">
          PAGE NOT FOUND
        </span>

        <h1 className="mt-5 text-3xl font-extrabold text-slate-800 sm:text-4xl">
          Oops! Lost Your Way?
        </h1>

        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-500">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track and keep your day productive!
        </p>

        {/* Navigation buttons */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            🏠 Back to Home
          </Link>

          <Link
            to="/all"
            className="rounded-xl border border-blue-200 bg-white px-8 py-3.5 font-semibold text-blue-700 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-50"
          >
            📋 View All Tasks
          </Link>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6">
          <p className="text-sm font-medium text-slate-400">
            TodoManager · Stay Productive
          </p>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
