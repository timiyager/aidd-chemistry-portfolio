import { skills } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="text-3xl font-bold text-white">Skills &amp; tools</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <div key={group.category} className="card p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-300">
              {group.category}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
