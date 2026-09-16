export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10">
      <div className="section flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Let&apos;s collaborate</h2>
          <p className="mt-2 max-w-md text-slate-400">
            Interested in AI for drug discovery? Reach out to talk about models,
            data, or a project.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:hello@aidd.chem"
            className="rounded-lg bg-brand-500 px-5 py-2.5 font-medium text-slate-950 transition hover:bg-brand-400"
          >
            Email me
          </a>
          <a
            href="https://github.com/timiyager/aidd-chemistry-portfolio"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/15 px-5 py-2.5 font-medium text-white transition hover:border-brand-400/60"
          >
            GitHub
          </a>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} AIDD Chemistry Portfolio · Built with React,
        Vite &amp; smiles-drawer
      </div>
    </footer>
  )
}
