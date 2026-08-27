# TangyWebAi Project Guidelines

## Response Format

- Mention validation results and any remaining limitations when code was changed.

## Technology

- The application is a Vue 3 + Vite + TypeScript project.
- Use the existing package scripts and project structure.
- Use Tailwind CSS and the existing CSS variables for styling; preserve the Casa Limone restaurant visual language.
- Use Lucide Vue for icons and keep interactive controls keyboard accessible.

## Architecture

- Keep Firebase initialization centralized in `src/services/firebase.ts` and reuse the singleton Firebase app.
- Keep Firestore access in service modules such as `src/services/menu.ts`; UI components must not call Firebase directly.
- Use typed models from `src/types/` for products, categories, and form inputs.
- Products reference categories through `categoryId`; do not duplicate category names or hardcode product/category records in UI code.
- Keep public menu and admin functionality separated by route/view. Leave a clear boundary for future Firebase Authentication and admin authorization.
- Store browser Firebase configuration in environment variables only. Never commit credentials, service-account JSON files, or real `.env` files.
- The seed workflow uses the Firebase Admin SDK through `scripts/seed.mjs`; keep it idempotent and use fixed document IDs when adding seed data.

## Data And Security

- Use Firestore collections named `products` and `categories`.
- Use Firebase server timestamps for `createdAt` and `updatedAt`.
- Public menu queries must match Firestore rules: only available products and active categories are public.
- Do not use public-write Firestore rules. Future admin writes must require authenticated admin authorization.
- Before deleting a category, check for products that reference it and block deletion until those products are reassigned or removed.
- Do not expose raw Firebase errors to users; map them to actionable safe messages.
- Do not add composite indexes speculatively. Add and record one only when an actual Firestore query requires it.

## Testing And Validation

- Use Vitest with Vue Test Utils and jsdom for unit/component tests.
- Add focused tests for new behavior, especially filtering, validation, Firebase error handling, loading/error states, modal interactions, and CRUD workflows.
- Run `npm run test`, `npm run type-check`, and `npm run build-only` after relevant changes.
- Use `npm run test:coverage` when evaluating test coverage.
- Do not weaken or skip tests to make a command pass.

## UI And Accessibility

- Keep layouts responsive across mobile, tablet, and desktop.
- Provide semantic HTML, labels, visible focus states, meaningful image alt text, and keyboard operation.
- Dialogs must support Escape closing, focus management, and appropriate outside-click behavior.
- Distinguish loading, empty, success, and error states clearly.
- Preserve unrelated user changes and avoid broad refactors.