---
title: React hooks
description: Follow the rules of hooks, keep effects for syncing with outside systems, and list real dependencies.
globs: ["**/*.tsx", "**/*.jsx", "**/*.ts"]
alwaysApply: false
versions: { react: "19" }
updated: 2026-12-14
tags: [react, hooks]
---
- Call hooks at the top level of a component or custom hook, never in loops or conditions.
- Use an effect only to sync with something outside React. Do not use it to derive data or respond to events.
- List every value the effect uses in its dependency array. Fix the code rather than silencing the lint rule.
- Return a cleanup function from effects that subscribe, set timers or start requests.
- Name custom hooks `useSomething` and keep them free of rendering.
- Reach for memoisation only after you have measured a problem.
