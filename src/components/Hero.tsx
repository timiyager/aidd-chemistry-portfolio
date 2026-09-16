export default function Hero() {
  return (
    <section id="top" className="hero-grid relative overflow-hidden">
      <div className="section flex flex-col items-start gap-6 pt-24 md:pt-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-3 py-1 text-xs font-medium text-brand-200">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" />
          AI-Driven Drug Discovery
        </span>

        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
          Designing better medicines with{' '}
          <span className="bg-gradient-to-r from-brand-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
            machine learning &amp; chemistry
          </span>
        </h1>

        <p className="max-w-2xl text-lg text-slate-300">
          I build models and tools across the drug-discovery pipeline — from
          generative molecule design and binding-affinity prediction to ADMET
          triage and retrosynthesis planning.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="#explorer"
            className="rounded-lg bg-brand-500 px-5 py-2.5 font-medium text-slate-950 transition hover:bg-brand-400"
          >
            Try the molecule explorer
          </a>
          <a
            href="#projects"
            className="rounded-lg border border-white/15 px-5 py-2.5 font-medium text-white transition hover:border-brand-400/60"
          >
            View projects
          </a>
        </div>
      </div>
    </section>
  )
}
