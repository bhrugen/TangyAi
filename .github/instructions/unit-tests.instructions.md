---
description: "Use when writing or updating Vitest unit tests for this Vue application."
name: "Unit Test Guidelines"
applyTo: "**/*.test.ts"
---
# Unit Test Guidelines

- Use Vitest as the test runner.
- Write one behavior per test; describe the behavior in the test name.
- Mock the Firebase service layer; never mock or call Firestore APIs directly.
- Do not add snapshot tests. Assert rendered text or explicit values.
- Test filtering, search, form validation, and data utilities, not framework internals.
- Keep each test file next to the unit it covers.
