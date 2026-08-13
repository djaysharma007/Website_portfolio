const education = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering",
    institution: "KLH University",
    period: "2025 — 2029",
    description:
      "Focused on computer science fundamentals, programming, data structures, databases, software development, and emerging technologies.",
  },
]

function Education() {
  return (
    <section id="education" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
            Education
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Academic journey.
          </h2>
        </div>

        {/* Education Timeline */}
        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute left-3 top-0 hidden h-full w-px bg-white/10 sm:block" />

          {education.map((item) => (
            <div
              key={`${item.degree}-${item.institution}`}
              className="relative sm:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 top-8 hidden h-7 w-7 items-center justify-center rounded-full border border-purple-400/30 bg-[#050816] sm:flex">
                <div className="h-2.5 w-2.5 rounded-full bg-purple-400 shadow-lg shadow-purple-400/50" />
              </div>

              {/* Education Card */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/[0.07]">

                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-300">
                      {item.period}
                    </p>

                    <h3 className="mt-2 text-2xl font-semibold text-white">
                      {item.degree}
                    </h3>

                    <p className="mt-1 text-lg text-slate-300">
                      {item.field}
                    </p>
                  </div>

                  <span className="w-fit rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400">
                    {item.institution}
                  </span>
                </div>

                <p className="mt-6 max-w-3xl leading-7 text-slate-400">
                  {item.description}
                </p>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Education