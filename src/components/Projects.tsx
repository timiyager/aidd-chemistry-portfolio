import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="text-3xl font-bold text-white">Selected projects</h2>
      <p className="mt-2 max-w-2xl text-slate-400">
        A sample of applied work across the discovery pipeline.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="card p-6 hover:border-brand-400/40">
            <h3 className="text-xl font-semibold text-white">{p.title}</h3>
            <p className="mt-1 text-sm font-medium text-brand-300">
              {p.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {p.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-md bg-white/5 px-2 py-1 text-xs text-slate-300"
                >
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
