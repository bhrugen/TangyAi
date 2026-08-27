# TangyWebAi Project Guidelines

## Response Format

- Begin every final response with exactly: `Summary1: [summary]`.
- Mention validation results and remaining limitations when code was changed.

## Project

- The application is a Vue 3 + Vite + TypeScript project.
- Use the existing package scripts and project structure.
- Use Tailwind CSS and the existing CSS variables; preserve the Casa Limone restaurant visual language.

## Architecture

- Keep public menu and admin functionality separated by route/view. Leave a clear boundary for future Firebase Authentication and admin authorization.
- Use typed domain models from `src/types/` and keep product-category relationships normalized through `categoryId`.
- Keep data access and external-service boundaries out of presentation components.
- Store configuration and credentials outside source code and version control.

## Testing And Validation

- Run `npm run test`, `npm run type-check`, and `npm run build-only` after relevant changes.
- Use `npm run test:coverage` when evaluating test coverage.
- Do not weaken, skip, or rewrite tests merely to make a command pass.
- Preserve unrelated user changes and avoid broad refactors.