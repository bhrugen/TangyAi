---
name: accessibility-release-review
description: 'Review Vue features and releases for accessibility risks before shipping. Use for keyboard access, labels, focus management, dialogs, semantic HTML, error messaging, and release validation. Keep the review read-only unless fixes are explicitly requested.'
argument-hint: 'Describe the feature, release, route, or files to review'
user-invocable: true
---

# Accessibility Release Review

## When to Use

Use this workflow before releasing or approving changes to the Vue application, especially when the change affects:

- Vue views or components and their interactive controls.
- Forms, validation, loading, empty, or error states.
- Dialogs, menus, navigation, filtering, or dynamically updated content.
- Focus behavior, keyboard-only use, visible focus, labels, or accessible names.

This is a read-only review. Do not modify source files, tests, configuration, or documentation unless the user explicitly asks for fixes.

## Procedure

1. Read the relevant project instructions and identify the review scope from the user's request. Inspect only the affected routes, Vue components, services, styles, and nearby tests needed to assess the change.
2. Load the [accessibility checklist](./references/accessibility-checklist.md) and use it as the review rubric. Do not duplicate the repository instruction files or treat the checklist as a substitute for them.
3. Trace each interactive workflow from rendered markup through its state changes. Review:
   - Semantic elements and heading structure.
   - Keyboard access, tab order, Enter/Space behavior, Escape handling, and visible focus states.
   - Form labels, required fields, validation feedback, and clear error messages.
   - Accessible names and meaningful alternatives for icons and images.
   - Dialog roles, modal behavior, focus placement, focus return, and outside-click behavior.
   - Loading, empty, success, and failure states, including live-region behavior where appropriate.
   - Responsive layout risks such as clipped text, overlap, or controls becoming unusable.
4. Check nearby tests for user-visible accessibility behavior. Identify missing regression coverage without adding tests during a read-only review.
5. Inspect `TangyWebAi/package.json` for available validation scripts and run relevant commands from `TangyWebAi/` when available:
   - `npm run test`
   - `npm run type-check`
   - `npm run build-only`
   - `npm run test:coverage` only when coverage is relevant to the review request.
6. Check for accessibility-specific tooling such as axe, Lighthouse, pa11y, or Vue accessibility linting. If none is configured, state that automated accessibility validation was unavailable. Do not install tooling as part of this review.
7. Report findings first, ordered by severity. Include the affected file and symbol or nearby line when possible, the user impact, and a focused remediation suggestion. Separate confirmed findings from assumptions and tooling gaps.

## Review Boundaries

- Do not make edits unless the user explicitly changes the request from review to implementation or asks for fixes.
- Do not infer compliance from passing type-checks or unit tests; those checks do not replace keyboard, screen reader, contrast, or zoom evaluation.
- Do not claim a manual browser or assistive-technology check was performed unless it was actually run.
- Preserve unrelated user changes and avoid broad architectural recommendations.

## Required Report

End with this exact structure:

```text
Findings:
- [Severity] <file/symbol>: <problem, user impact, and focused recommendation>
- <"None" if no findings>

Assumptions: <scope, interaction, or expected behavior assumptions, or "None">
Validation: <commands run and results, or "Not run">
Missing tooling: <accessibility tooling or manual checks unavailable, or "None">
Summary: <release risk and whether the reviewed scope is ready, blocked, or needs follow-up>
```
