---
title: React components
description: Small function components, derived state instead of copied state, and stable keys.
globs: ["**/*.tsx", "**/*.jsx"]
alwaysApply: false
versions: { react: "19" }
updated: 2026-12-14
tags: [react, frontend]
---
- Write function components. Keep each one focused; extract a child component when a block has its own state or purpose.
- Compute values from props and state during render instead of copying them into new state.
- Use stable ids as list keys, never the array index when items can move.
- Keep props small and typed. Pass children instead of many render flags.
- Lift state up only as far as the components that share it.
- Do not mutate props or state. Create new objects and arrays.
