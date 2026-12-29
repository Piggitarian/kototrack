const Navbar = () => {
  return (
   <header className="border-b border-zinc-800 bg-[#121214]">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            {/* left side */}
            <span className="text-lg font-bold tracking-tight text-purple-50">
                KotoTrack
            </span>
            {/* Center: Nav Links (hidden on tiny mobile screens so it never overflows) */}
            <ul className="hidden items-center gap-6 text-sm md:flex text-zinc-400">
                <li className="font-medium text-white">Dashboard</li>
                <li className="flex items-center gap-2 hover:text-white">Review <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-xs font-medium text-purple-300">18</span></li>
                <li className="hover:text-white">Practice</li>
                <li className="hover:text-white">Admin</li>
            </ul>
            {/* Right: Profile / Action */}
            <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 py-1 pl-1.5 pr-3 text-sm">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-500/30 text-xs font-bold text-purple-300">
                    P
                </span>
                <span className="font-medium text-zinc-200">Duckki</span>
            </div>
        </nav>
   </header>
  );
};

export default Navbar;

// this is a basic idea not final most prbaly i wont even have a nav at top in the final itiration this is just me learning react and implimenting it