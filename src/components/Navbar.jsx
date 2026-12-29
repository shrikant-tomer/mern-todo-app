import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
    `relative rounded-xl px-4 py-2.5 text-sm font-semibold
    transition-all duration-300 ease-in-out
    ${
      isActive
        ? "bg-white text-blue-700 shadow-lg shadow-black/10"
        : "text-slate-200 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 shadow-xl backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-col items-center justify-center gap-3 px-4 py-3 sm:flex-row sm:justify-between sm:px-6">
        {/* Logo */}
        <NavLink to="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 text-2xl shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
            ✓
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-wide text-white">
              Todo<span className="text-blue-400">Manager</span>
            </h1>
            <p className="text-[10px] font-medium tracking-[0.2em] text-slate-400">
              STAY PRODUCTIVE
            </p>
          </div>
        </NavLink>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/create" className={navLinkClass}>
            + Create Todo
          </NavLink>

          <NavLink to="/all" className={navLinkClass}>
            All Todos
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
