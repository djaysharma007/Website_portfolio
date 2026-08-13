const projects = [
  {
    title: "Placement Prediction System",
    description:
      "A machine learning project designed to analyze student attributes and predict placement outcomes using a structured data pipeline.",
    technologies: ["Python", "Pandas", "Scikit-learn", "FastAPI"],
    github: "https://github.com/djaysharma007/Placement_Predict",
    featured: true,
  },
  {
    title: "Developer Dashboard",
    description:
      "A responsive developer dashboard built with React featuring reusable components, API integration, state management, and modern UI design.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "REST API"],
    github: "#",
    featured: false,
  },
  {
    title: "Algorithm Visualization Platform",
    description:
      "An educational platform for visualizing algorithms through step-by-step animations and comparing their performance using execution metrics.",
    technologies: ["Python", "DSA", "Algorithms", "Data Visualization"],
    github: "#",
    featured: false,
  },
]

function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
            Selected Work
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Projects I've built.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            A selection of projects that demonstrate my ability to apply
            programming, development, and problem-solving skills to practical
            applications.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 lg:grid-cols-2">

          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`group rounded-3xl border border-white/10 bg-white/5 p-7 shadow-xl backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-white/20 hover:bg-white/[0.07] ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >
              {/* Project Number */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-purple-300">
                  0{index + 1}
                </span>

                {project.featured && (
                  <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-xs text-purple-200">
                    Featured
                  </span>
                )}
              </div>

              {/* Project Content */}
              <div className="mt-8">
                <h3 className="text-2xl font-semibold text-white transition group-hover:text-purple-200">
                  {project.title}
                </h3>

                <p className="mt-4 max-w-3xl leading-7 text-slate-400">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Project Link */}
              <div className="mt-7">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-purple-300"
                >
                  View on GitHub
                  <span className="transition-transform group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects