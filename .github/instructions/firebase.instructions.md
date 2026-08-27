---
description: "Use when writing or updating Firebase, Firestore, security rules, indexes, or seed-script code."
name: "Firebase Guidelines"
applyTo: "TangyWebAi/src/services/**/*.ts"
---
# Firebase Guidelines

- Use the Firebase modular SDK and keep browser initialization centralized in `src/services/firebase.ts`; reuse one Firebase app instance.
- Keep Firestore access in typed service modules. UI components must not import or call Firestore APIs directly.
- Store browser configuration in `VITE_` environment variables. Never hardcode credentials, commit real `.env` files, or expose service-account JSON to browser code.
- Use the Firebase Admin SDK only in trusted server-side scripts such as `scripts/seed.mjs`; never use Admin credentials in client code.
- Use server timestamps for `createdAt` and `updatedAt`, validate and normalize input before writes, and preserve stable document IDs for repeatable seed data.
- Keep seed scripts idempotent, use batched writes where appropriate, and fail clearly when required credentials or project configuration are missing.
- Deny unauthenticated writes in production. Future admin writes must require Firebase Authentication plus an explicit admin authorization check or custom claim.
- Keep security rules aligned with query constraints. Remember that Firestore rules are not filters: a query must be provably allowed as a whole.
- Do not expose raw Firebase errors to users. Map known error codes to safe, actionable messages and log sensitive details only in trusted environments.
- Avoid unnecessary reads, listeners, and compound queries. Add composite indexes only when a real query requires one, then record the index definition in `firestore.indexes.json`.
- Check product references before deleting categories; prevent deletion while products still use the category.
- Test service behavior, error mapping, and security rules with mocks or the Firebase Emulator Suite. Never weaken or skip tests to make Firebase checks pass.
