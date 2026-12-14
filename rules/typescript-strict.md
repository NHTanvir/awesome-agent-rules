---
title: TypeScript strict mode
description: Use strict compiler options and precise types; no any, no non-null assertions to silence errors.
globs: ["**/*.ts", "**/*.tsx"]
alwaysApply: false
versions: { typescript: ">=5" }
updated: 2026-12-14
tags: [typescript, types]
---
- Keep `strict` on in tsconfig. Add `noUncheckedIndexedAccess` for new projects.
- Do not use `any`. Use `unknown` for data you have not checked and narrow it before use.
- Do not use `!` or `as` to silence an error. Fix the type or check the value.
- Model states with discriminated unions instead of several optional fields.
- Export the smallest type surface a module needs; keep helper types private.
- Prefer `readonly` arrays and properties for data that should not change.
