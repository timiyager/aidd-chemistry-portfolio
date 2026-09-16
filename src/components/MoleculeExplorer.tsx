import { useMemo, useState } from 'react'
import { molecules } from '../data/molecules'
import MoleculeViewer from './MoleculeViewer'

// Interactive panel: pick a preset molecule or type your own SMILES and see the
// structure render live. This is the "hello-world" of the chemistry portfolio.
export default function MoleculeExplorer() {
  const [selectedName, setSelectedName] = useState(molecules[0].name)
  const [customSmiles, setCustomSmiles] = useState('')

  const active = useMemo(
    () => molecules.find((m) => m.name === selectedName) ?? molecules[0],
    [selectedName],
  )

  const smiles = customSmiles.trim() || active.smiles

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-white">Molecule library</h3>
        <p className="mt-1 text-sm text-slate-400">
          Select a compound or paste any SMILES to render its 2D structure.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {molecules.map((m) => {
            const isActive = m.name === active.name && !customSmiles.trim()
            return (
              <button
                key={m.name}
                type="button"
                onClick={() => {
                  setSelectedName(m.name)
                  setCustomSmiles('')
                }}
                className={
                  'rounded-full border px-3 py-1.5 text-sm transition ' +
                  (isActive
                    ? 'border-brand-400 bg-brand-400/15 text-brand-200'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-brand-400/50 hover:text-white')
                }
              >
                {m.name}
              </button>
            )
          })}
        </div>

        <label className="mt-6 block text-sm font-medium text-slate-300">
          Custom SMILES
          <input
            type="text"
            value={customSmiles}
            onChange={(e) => setCustomSmiles(e.target.value)}
            placeholder={active.smiles}
            spellCheck={false}
            className="mt-2 w-full rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 font-mono text-sm text-white outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400"
          />
        </label>

        {!customSmiles.trim() && (
          <div className="mt-6 rounded-lg border border-white/10 bg-slate-900/40 p-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold text-white">{active.name}</span>
              <span className="font-mono text-xs text-brand-300">
                {active.formula}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-400">{active.blurb}</p>
          </div>
        )}
      </div>

      <div className="card flex items-center justify-center p-6">
        <MoleculeViewer smiles={smiles} />
      </div>
    </div>
  )
}
