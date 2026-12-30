import { Link, NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-1.5 transition ${
    isActive ? "font-medium text-white" : "text-zinc-400 hover:text-white"
  }`;


const Navbar = () => {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 flex-wrap gap-y-3">
        <Link to="/" className="text-lg font-bold text-white">
          KotoTrack
        </Link>
        {/* Dashboard */}
        <div className="order-3 flex w-full items-center justify-between gap-4 border-t border-zinc-800/80 pt-3 text-sm sm:order-none sm:w-auto sm:justify-start sm:gap-6 sm:border-0 sm:pt-0">
          <NavLink to="/" end className={navLinkClass}>
            Dashboard
          </NavLink>
                {/* review */}
          <NavLink to="/review" className={navLinkClass}>
            <span>Review</span>
            <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-xs font-medium text-purple-300">
              18
            </span>
          </NavLink>
                {/* practice */}
          <NavLink to="/practice" className={navLinkClass}>
            Practice
          </NavLink>
                   {/* browse */}
          <NavLink to="/browse" className={navLinkClass}>
            Browse
          </NavLink>
        </div>

        <Link
          to="/login"
          className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-200 transition hover:border-zinc-700 hover:text-white"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-500/30 text-xs font-semibold text-purple-300">
            P
          </span>
          <span>Duckki</span>
        </Link>

      </nav>
    </header>
  );
};

export default Navbar;