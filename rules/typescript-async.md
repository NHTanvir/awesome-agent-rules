---
title: TypeScript async code
description: Await every promise, run independent work in parallel, and handle rejections once at a boundary.
globs: ["**/*.ts", "**/*.tsx"]
alwaysApply: false
versions: { typescript: ">=5" }
updated: 2026-12-14
tags: [typescript, async]
---
- Never leave a promise floating. Await it, return it, or mark it deliberately with a comment.
- Use `Promise.all` for independent calls and `Promise.allSettled` when one failure must not stop the others.
- Do not mix `async` functions with callbacks that also return values.
- Put timeouts and cancellation (AbortSignal) on network calls.
- Catch errors at the boundary that can report them, not in every function.
- Do not use `await` inside a loop when the iterations do not depend on each other.
