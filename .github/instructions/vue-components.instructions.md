---
description: "Use when creating or updating Vue components in this Vue 3 application."
name: "Vue Component Guidelines"
applyTo: "**/*.vue"
---
# Vue Component Guidelines

- Use Vue 3 with `<script setup lang="ts">` and TypeScript types for props, emits, and exposed state.
- Keep components focused on presentation and interaction; keep Firebase and other data access in service modules.
- Prefer small reusable components with clear single responsibilities. Avoid putting unrelated page, data, and form logic in one component.
- Use explicit props and emits for component communication. Avoid hidden global state or duplicated data.
- Keep loading, empty, success, and error states explicit and distinct.
- Use semantic HTML, labeled controls, keyboard-accessible interactions, visible focus states, and meaningful image alt text.
- Dialogs must support Escape closing, focus management, and appropriate outside-click behavior.
- Use Lucide Vue for icons and provide accessible labels for icon-only controls.
- Use Tailwind CSS and the project CSS variables; preserve the Casa Limone visual language and responsive behavior.
- Do not hardcode Firebase data, categories, credentials, or environment values in components.
- Add focused component tests for user-visible behavior with Vitest and Vue Test Utils; avoid snapshot tests and framework-internal assertions.
