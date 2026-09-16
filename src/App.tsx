import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MoleculeExplorer from './components/MoleculeExplorer'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />

        <section id="explorer" className="section pt-4">
          <h2 className="text-3xl font-bold text-white">
            Interactive molecule explorer
          </h2>
          <p className="mt-2 max-w-2xl text-slate-400">
            Parse and render 2D chemical structures directly in the browser from
            SMILES notation.
          </p>
          <div className="mt-10">
            <MoleculeExplorer />
          </div>
        </section>

        <Projects />
        <Skills />
      </main>
      <Footer />
    </div>
  )
}
