function Navbar() {
  return (
    <nav className="fixed left-1/2 top-6 z-50 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 shadow-xl backdrop-blur-xl">
      <div className="flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-bold tracking-tight"
        >
          <span className="text-white">D</span>
          <span className="text-purple-400">.</span>
        </a>

        {/* Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <a
            href="#home"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            Home
          </a>

          <a
            href="#about"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            About
          </a>

          <a
            href="#skills"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            Projects
          </a>

          <a
            href="#education"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            Education
          </a>

          <a
            href="#contact"
            className="rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-200 transition hover:bg-purple-500/20"
          >
            Contact
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar