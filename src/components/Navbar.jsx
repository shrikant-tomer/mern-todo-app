import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
    `rounded-xl px-4 py-2 text-base font-semibold transition-all duration-300 ${
      isActive
        ? "bg-white text-blue-600 shadow-md"
        : "text-white hover:bg-white/20 hover:text-white"
    }`;

  return (
    <nav className="h-20 sticky top-0 z-50 w-full border-b border-white/20 bg-linear-to-r from-slate-900 via-blue-900 to-slate-900 shadow-xl backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <h1 className="cursor-pointer text-2xl font-extrabold tracking-wide text-white">
          📝 Todo Manager
        </h1>

        <div className="flex items-center gap-4">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/create" className={navLinkClass}>
            Create Todo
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
