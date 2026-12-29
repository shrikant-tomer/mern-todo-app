import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `block rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "bg-white text-blue-700 shadow-lg"
        : "text-slate-200 hover:bg-white/10 hover:text-white"
    }`;

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 shadow-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Main Navbar */}
        <div className="flex min-h-20 items-center justify-between">
          {/* Logo */}
          <NavLink
            to="/"
            onClick={closeMenu}
            className="group flex items-center gap-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 text-2xl shadow-lg transition group-hover:rotate-6">
              ✓
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-wide text-white sm:text-xl">
                Todo<span className="text-blue-400">Manager</span>
              </h1>

              <p className="text-[9px] font-medium tracking-[0.2em] text-slate-400">
                STAY PRODUCTIVE
              </p>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-3 md:flex">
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

          {/* Desktop User Section */}
          <div className="hidden items-center gap-3 md:flex">
            <span className="text-sm font-medium text-blue-200">
              Hi, {user?.name}
            </span>

            <button
              onClick={handleLogout}
              className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-300 transition hover:bg-red-500 hover:text-white"
            >
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-xl text-white transition hover:bg-white/10 md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="border-t border-white/10 pb-4 pt-4 md:hidden">
            <div className="flex flex-col gap-2">
              <NavLink to="/" end onClick={closeMenu} className={navLinkClass}>
                Home
              </NavLink>

              <NavLink
                to="/create"
                onClick={closeMenu}
                className={navLinkClass}
              >
                + Create Todo
              </NavLink>

              <NavLink to="/all" onClick={closeMenu} className={navLinkClass}>
                All Todos
              </NavLink>

              <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-sm font-medium text-blue-200">
                  Hi, {user?.name}
                </span>

                <button
                  onClick={handleLogout}
                  className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500 hover:text-white"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
