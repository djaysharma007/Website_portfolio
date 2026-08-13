function Contact() {
  return (
    <section id="contact" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
            Contact
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Let's build something.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Have a project idea, opportunity, or just want to connect?
            Feel free to reach out.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Contact Information */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur-xl">

            <h3 className="text-2xl font-semibold text-white">
              Get in touch
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              I'm always open to discussing projects, collaboration,
              internships, and new opportunities.
            </p>

            <div className="mt-8 space-y-5">

              <a
                href="mailto:your.email@example.com"
                className="block rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Email
                </p>

                <p className="mt-1 text-sm text-slate-200">
                  dhananjaysharma18007@gmail.com
                </p>
              </a>

              <a
                href="https://github.com/djaysharma007"
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  GitHub
                </p>

                <p className="mt-1 text-sm text-slate-200">
                  github.com/djaysharma007
                </p>
              </a>

             

            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={(event) => event.preventDefault()}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur-xl"
          >
            <div className="grid gap-6 sm:grid-cols-2">

              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm text-slate-300"
                >
                  Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-slate-600 transition focus:border-purple-400/40 focus:bg-white/5"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm text-slate-300"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-slate-600 transition focus:border-purple-400/40 focus:bg-white/5"
                />
              </div>

            </div>

            <div className="mt-6">
              <label
                htmlFor="subject"
                className="mb-2 block text-sm text-slate-300"
              >
                Subject
              </label>

              <input
                id="subject"
                type="text"
                placeholder="What would you like to discuss?"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-slate-600 transition focus:border-purple-400/40 focus:bg-white/5"
              />
            </div>

            <div className="mt-6">
              <label
                htmlFor="message"
                className="mb-2 block text-sm text-slate-300"
              >
                Message
              </label>

              <textarea
                id="message"
                rows="6"
                placeholder="Write your message..."
                className="w-full resize-none rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-slate-600 transition focus:border-purple-400/40 focus:bg-white/5"
              />
            </div>

            <button
              type="submit"
              className="mt-6 rounded-full bg-white px-7 py-3 font-semibold text-slate-900 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-white/10"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  )
}

export default Contact