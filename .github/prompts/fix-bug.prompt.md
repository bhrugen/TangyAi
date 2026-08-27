---
description: "Diagnose and fix a reported bug with the smallest safe code change, then report what was wrong and what changed."
name: "Fix Bug"
argument-hint: "Describe the bug, error message, or steps to reproduce"
agent: "agent"
---
Diagnose and fix the following bug: ${input:bug:Describe the bug, error message, or steps to reproduce}

## Process

1. Reproduce or confirm the bug first. Read the relevant files and, if applicable, run the project's existing test/build/type-check commands to see the actual failure before changing anything.
2. Find the root cause. Do not guess; trace the failure to the specific line(s) or logic responsible.
3. Apply the smallest, safest fix that resolves the root cause:
   - Prefer a minimal, targeted change over a rewrite or refactor.
   - Do not change unrelated code, formatting, or files.
   - Do not weaken tests, types, or validation to make the bug disappear.
   - Follow the conventions in this project's instruction files (path-specific `.github/instructions/*.instructions.md` and `.github/copilot-instructions.md`).
4. Validate the fix by re-running the relevant tests, type-check, and build commands. Add a regression test if one does not already exist and the codebase has a test setup.

## Required Final Report

End with a concise report in this exact structure:

```text
What was wrong: <root cause, in 1-3 sentences>
What was updated: <files and the specific change made, in 1-3 sentences>
Validation: <commands run and their result>
```

If the bug cannot be safely fixed with a small change (for example, it requires a larger design decision), stop and explain why instead of forcing a risky fix.
