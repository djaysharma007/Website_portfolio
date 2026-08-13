function About() {
  return (
    <section id="about" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
            About Me
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            More than just code.
          </h2>
        </div>

        {/* About Grid */}
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">

          {/* Main About Card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur-xl sm:p-10">
            <p className="text-lg leading-8 text-slate-300">
              I'm a computer science student and aspiring software developer
              interested in building practical applications and solving
              problems through technology.
            </p>

            <p className="mt-6 leading-8 text-slate-400">
              I enjoy working across frontend development, programming,
              databases, and data-driven applications. My goal is to
              continuously improve my technical skills by building projects
              that solve real problems and provide a useful user experience.
            </p>

            <p className="mt-6 leading-8 text-slate-400">
              I'm currently focused on strengthening my foundations in
              software development, data structures and algorithms, and
              modern web technologies.
            </p>
          </div>

          {/* Quick Info */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">

            <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl">
              <p className="text-sm text-slate-500">Focus</p>

              <p className="mt-2 text-xl font-semibold text-white">
                Software Development
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Building practical and scalable applications.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl">
              <p className="text-sm text-slate-500">Interests</p>

              <p className="mt-2 text-xl font-semibold text-white">
                Web • DSA • Data
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Exploring technologies through hands-on projects.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default About