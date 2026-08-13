function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

        {/* Hero Content */}
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-purple-300">
            Hello, I'm Dhananjay
          </p>

          <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Building
            <span className="block bg-gradient-to-r from-purple-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
              digital experiences.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            A passionate developer focused on building modern, practical, and
            user-friendly applications while continuously expanding my
            technical skills.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-white px-6 py-3 font-semibold text-slate-900 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-white/10"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-5 text-sm text-slate-400">
            <a
              href="https://github.com/djaysharma007"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              GitHub ↗
            </a>

            <span className="h-1 w-1 rounded-full bg-slate-600" />

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Profile Glass Card */}
        <div className="relative hidden lg:block">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">

            <div className="rounded-3xl border border-white/10 bg-black/20 p-8">

              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Current Focus</p>
                  <p className="mt-1 font-semibold text-white">
                    Software Development
                  </p>
                </div>

                <div className="h-3 w-3 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
              </div>

              <div className="space-y-5">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-300">Frontend</span>
                    <span className="text-slate-500">React</span>
                  </div>

                  <div className="h-2 rounded-full bg-white/5">
                    <div className="h-2 w-[85%] rounded-full bg-gradient-to-r from-purple-500 to-blue-400" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-300">Programming</span>
                    <span className="text-slate-500">Java / Python</span>
                  </div>

                  <div className="h-2 rounded-full bg-white/5">
                    <div className="h-2 w-[80%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-300">Problem Solving</span>
                    <span className="text-slate-500">DSA</span>
                  </div>

                  <div className="h-2 rounded-full bg-white/5">
                    <div className="h-2 w-[75%] rounded-full bg-gradient-to-r from-cyan-500 to-purple-400" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero