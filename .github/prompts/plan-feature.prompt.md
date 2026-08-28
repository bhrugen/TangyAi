---
description: "Analyze and define a new feature before implementation, producing approval-ready requirements, scope, and validation criteria."
name: "Plan Feature"
argument-hint: "Describe the feature you want to plan"
agent: "agent"
---
Plan the following feature without implementing it: ${input:feature:Describe the feature you want to plan}

## Process

1. Inspect the relevant code, project instructions, existing patterns, and nearby tests before proposing a solution. Identify the smallest part of the system that owns the requested behavior.
2. Clarify the feature's goal and user-visible behavior. Record assumptions explicitly and identify questions that must be answered before implementation.
3. Define the scope:
   - List the in-scope behavior and explicit out-of-scope behavior.
   - Describe affected routes, components, services, types, data contracts, and configuration only where relevant.
   - Preserve existing public and admin boundaries, validation, security, and unrelated user changes.
4. Produce implementation-ready requirements:
   - User stories or use cases.
   - Functional requirements and important edge cases.
   - Acceptance criteria written as observable outcomes.
   - Test scenarios, including failure and empty states where applicable.
5. Propose a concise technical approach based on existing project conventions. Name likely files and symbols to change, but do not edit files or write implementation code.
6. Call out dependencies, risks, migration or rollout concerns, and unresolved decisions. Do not silently choose a behavior that changes the feature's scope.

## Required Final Report

End with a concise report in this exact structure:

```text
Feature goal: <the user problem and intended outcome, in 1-3 sentences>
Approved requirements: <numbered or semicolon-separated requirements and acceptance criteria>
Scope: <in-scope and out-of-scope behavior>
Technical approach: <proposed files, symbols, data flow, and test strategy>
Open questions: <unresolved decisions, or "None">
Validation plan: <checks that should pass after implementation>
```

Do not implement the feature, modify files, or present the plan as approved. Stop after presenting the plan so the user can review and approve the requirements.
