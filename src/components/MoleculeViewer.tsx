import { useEffect, useRef, useState } from 'react'
import SmilesDrawer from 'smiles-drawer'

interface MoleculeViewerProps {
  smiles: string
  width?: number
  height?: number
}

// Renders a 2D structure for a SMILES string into an inline SVG using
// smiles-drawer. Reports parse failures so callers can show validation state.
export default function MoleculeViewer({
  smiles,
  width = 420,
  height = 300,
}: MoleculeViewerProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    const trimmed = smiles.trim()
    if (!trimmed) {
      svg.innerHTML = ''
      setError(null)
      return
    }

    const drawer = new SmilesDrawer.SvgDrawer({ width, height })
    SmilesDrawer.parse(
      trimmed,
      (tree) => {
        try {
          drawer.draw(tree, svg, 'dark')
          setError(null)
        } catch {
          setError('Could not render this structure.')
        }
      },
      () => {
        svg.innerHTML = ''
        setError('Invalid SMILES string.')
      },
    )
  }, [smiles, width, height])

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative flex items-center justify-center rounded-xl border border-white/10 bg-slate-900/60"
        style={{ width, height }}
      >
        <svg
          ref={svgRef}
          data-testid="molecule-svg"
          width={width}
          height={height}
          role="img"
          aria-label="2D molecular structure"
        />
        {error && (
          <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-rose-300">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
