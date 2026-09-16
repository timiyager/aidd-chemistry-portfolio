export interface Project {
  title: string
  tagline: string
  description: string
  tags: string[]
}

export const projects: Project[] = [
  {
    title: 'Generative Ligand Design',
    tagline: 'Diffusion models for de novo molecules',
    description:
      'A generative pipeline that proposes novel, synthesizable ligands conditioned on a target binding pocket, then filters candidates with docking and ADMET predictors.',
    tags: ['PyTorch', 'Diffusion', 'RDKit', 'Docking'],
  },
  {
    title: 'Binding Affinity Predictor',
    tagline: 'Graph neural networks for potency',
    description:
      'A message-passing GNN that predicts protein–ligand binding affinity from 3D structure, benchmarked against PDBbind with calibrated uncertainty estimates.',
    tags: ['GNN', 'DGL', 'PDBbind', 'Uncertainty'],
  },
  {
    title: 'ADMET Property Suite',
    tagline: 'Multi-task molecular property models',
    description:
      'A multi-task learning model predicting solubility, permeability, and toxicity endpoints, exposed through a REST API for interactive triage of screening libraries.',
    tags: ['Multi-task', 'FastAPI', 'scikit-learn', 'SHAP'],
  },
  {
    title: 'Retrosynthesis Planner',
    tagline: 'Search-guided synthesis routes',
    description:
      'A template-based retrosynthetic planner using Monte Carlo tree search to find viable, low-cost synthetic routes for candidate molecules.',
    tags: ['MCTS', 'Templates', 'Route Scoring'],
  },
]

export interface SkillGroup {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    category: 'Cheminformatics',
    items: ['RDKit', 'OpenBabel', 'SMILES / SMARTS', 'Molecular Fingerprints'],
  },
  {
    category: 'Machine Learning',
    items: ['PyTorch', 'Graph Neural Networks', 'Diffusion Models', 'Active Learning'],
  },
  {
    category: 'Simulation',
    items: ['Molecular Docking', 'MD (GROMACS)', 'Free-Energy Perturbation'],
  },
  {
    category: 'Engineering',
    items: ['Python', 'FastAPI', 'TypeScript / React', 'Docker'],
  },
]
