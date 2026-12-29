const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 bg-[#121214] text-sm text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 md:flex-row">
        {/* Left: Copyright */}
        <p>© 2026 KotoTrack. Built for Japanese learners.</p>

        {/* Center: Placeholder Links */}
        <ul className="flex items-center gap-6">
          <li><a href="#" className="hover:text-white">Dashboard</a></li>
          <li><a href="#" className="hover:text-white">Review</a></li>
          <li><a href="#" className="hover:text-white">Practice</a></li>
          <li><a href="#" className="hover:text-white">About</a></li>
        </ul>

        {/* Right: Social Links / Icons */}
        <div className="flex items-center gap-4">
          <a href="https://github.com/Piggitarian/kototrack" aria-label="GitHub" className="hover:text-purple-400" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://discord.com/users/1035678677817626765" aria-label="Discord" className="hover:text-purple-400" target="_blank" rel="noreferrer">
            Discord
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;