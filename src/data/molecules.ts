export interface Molecule {
  name: string
  smiles: string
  blurb: string
  formula: string
}

// A curated set of well-known small-molecule drugs. SMILES strings are used by
// the interactive explorer to render 2D structures with smiles-drawer.
export const molecules: Molecule[] = [
  {
    name: 'Aspirin',
    smiles: 'CC(=O)OC1=CC=CC=C1C(=O)O',
    formula: 'C9H8O4',
    blurb: 'Acetylsalicylic acid — a classic NSAID and antiplatelet agent.',
  },
  {
    name: 'Caffeine',
    smiles: 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C',
    formula: 'C8H10N4O2',
    blurb: 'A methylxanthine central-nervous-system stimulant.',
  },
  {
    name: 'Ibuprofen',
    smiles: 'CC(C)CC1=CC=C(C=C1)C(C)C(=O)O',
    formula: 'C13H18O2',
    blurb: 'A widely used non-steroidal anti-inflammatory drug.',
  },
  {
    name: 'Paracetamol',
    smiles: 'CC(=O)NC1=CC=C(C=C1)O',
    formula: 'C8H9NO2',
    blurb: 'Acetaminophen — a common analgesic and antipyretic.',
  },
  {
    name: 'Penicillin G',
    smiles: 'CC1(C)SC2C(NC(=O)Cc3ccccc3)C(=O)N2C1C(=O)O',
    formula: 'C16H18N2O4S',
    blurb: 'A beta-lactam antibiotic that revolutionised medicine.',
  },
  {
    name: 'Imatinib',
    smiles:
      'CC1=C(C=C(C=C1)NC(=O)C2=CC=C(C=C2)CN3CCN(CC3)C)NC4=NC=CC(=N4)C5=CN=CC=C5',
    formula: 'C29H31N7O',
    blurb: 'A tyrosine-kinase inhibitor used in targeted cancer therapy.',
  },
]
