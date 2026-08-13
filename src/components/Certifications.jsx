const certifications = [
  {
    title: "Certification Name",
    issuer: "Issuing Organization",
    date: "2026",
    credential: "#",
  },
  {
    title: "Certification Name",
    issuer: "Issuing Organization",
    date: "2026",
    credential: "#",
  },
  {
    title: "Achievement / Certification",
    issuer: "Organization",
    date: "2026",
    credential: "#",
  },
]

function Certifications() {
  return (
    <section id="certifications" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
            Certifications & Achievements
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Continuous learning.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Certifications, courses, and achievements that reflect my
            commitment to continuously improving my technical knowledge.
          </p>
        </div>

        {/* Certifications */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
            >
              {/* Icon */}
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10 text-lg text-purple-300">
                ✦
              </div>

              <p className="mt-6 text-sm text-slate-500">
                {item.date}
              </p>

              <h3 className="mt-2 text-lg font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                {item.issuer}
              </p>

              <a
                href={item.credential}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex text-sm font-medium text-purple-300 transition hover:text-purple-200"
              >
                View credential ↗
              </a>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Certifications