# aidd-chemistry-portfolio

A modern portfolio site for **AI-Driven Drug Discovery (AIDD)** and computational
chemistry work. It showcases projects across the discovery pipeline and includes
an **interactive molecule explorer** that renders 2D chemical structures directly
in the browser from [SMILES](https://en.wikipedia.org/wiki/Simplified_Molecular_Input_Line_Entry_System)
notation.

## Tech stack

- [Vite](https://vite.dev/) + [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [smiles-drawer](https://github.com/reymond-group/smilesDrawer) for 2D molecule rendering
- ESLint (flat config) for linting

## Prerequisites

- Node.js 20+ (developed against Node 22)
- npm 10+

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
```

## Scripts

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start the Vite dev server (host-exposed)     |
| `npm run build`     | Type-check and produce a production build     |
| `npm run preview`   | Preview the production build                  |
| `npm run lint`      | Run ESLint over the project                   |
| `npm run typecheck` | Type-check without emitting output            |

## Project structure

```
src/
  components/        UI sections + the interactive molecule viewer
  data/              Molecule library, projects, and skills content
  App.tsx            Page composition
  main.tsx           App entry point
```

## Cloud Agent environment

This repository ships a [`.cursor/environment.json`](.cursor/environment.json)
so Cursor Cloud Agents boot ready to run:

- `install`: `npm ci`
- `terminals`: runs `npm run dev` (exposed on port `5173`)
