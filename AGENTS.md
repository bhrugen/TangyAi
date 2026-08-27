# TangyAi Project

TangyAi is a Vue 3, Vite, and TypeScript restaurant website for browsing a Firebase-backed menu, searching and filtering products, viewing product details, and managing products and categories through an administration view. The application uses Tailwind CSS for the Casa Limone visual language, Vitest for tests, and Firestore for menu data.

## Setup And Development

From the application directory:

```powershell
cd TangyWebAi
npm install
npm run dev
```

The development server is available at `http://localhost:5173/`.

## Testing

From `TangyWebAi/`:

```powershell
npm run test
npm run test:coverage
npm run type-check
npm run build-only
```

## Image Policy

Product and banner images must be stored and handled as URL strings only. Never implement image file uploads or commit image files for product or banner content. Validate image URLs before saving them.

## Firebase Boundary

Firebase initialization, Firestore queries, mutations, error mapping, and related Firebase logic belong in the service layer under `TangyWebAi/src/services/`. Components should consume typed service APIs and must not import or call Firebase or Firestore APIs directly. Seed and deployment tooling may use trusted server-side scripts, but credentials must never enter browser code or version control.

## Instruction Scope

This file contains only tool-agnostic project orientation and boundaries. Use `.github/copilot-instructions.md` for workspace-wide conventions and `.github/instructions/` for path-specific Vue, Firebase, and test guidance. Avoid duplicating those files here; when rules overlap, follow the more specific path-specific guidance.
