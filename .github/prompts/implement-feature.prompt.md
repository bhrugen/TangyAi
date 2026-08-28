---
description: "Implement an approved feature from its requirements, following existing project patterns and validating the result."
name: "Implement Feature"
argument-hint: "Paste the approved feature requirements"
agent: "agent"
---
Implement the following approved feature requirements: ${input:requirements:Paste the approved feature requirements}

## Process

1. Read the relevant project instructions and inspect the code paths, types, services, routes, components, and tests named or implied by the approved requirements. Confirm the requirements are specific enough to implement safely before editing.
2. Translate each requirement and acceptance criterion into a concrete implementation task. Trace behavior to the owning abstraction and preserve existing public/admin boundaries, normalized data relationships, URL-only image handling, and external-service boundaries.
3. Implement the smallest complete change:
   - Follow existing project conventions and public APIs.
   - Keep presentation components free of direct Firebase or Firestore access.
   - Preserve unrelated user changes and avoid broad refactors.
   - Add or update focused tests for new behavior, edge cases, and failure states.
4. Run focused tests or checks for the changed slice first. Repair relevant failures in that slice and rerun the same checks.
5. Run the project's standard validation commands: `npm run test`, `npm run type-check`, and `npm run build-only` from `TangyWebAi/`. Do not weaken, skip, or rewrite tests merely to make validation pass.
6. Compare the implementation against every approved requirement and acceptance criterion. Report any requirement that could not be completed, along with the reason and remaining risk.

## Required Final Report

End with a concise report in this exact structure:

```text
What was implemented: <feature behavior and key files changed, in 1-3 sentences>
Requirements coverage: <how the approved requirements and acceptance criteria were satisfied, or any gaps>
Validation: <commands run and their result>
Remaining limitations: <known limitations, follow-up decisions, or "None">
```

If the requirements are ambiguous, contradictory, or require a larger design decision, stop before editing and explain the blocking questions. Do not invent approval for unresolved scope.
