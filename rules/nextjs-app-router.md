---
title: Next.js App Router
description: Server components first, typed route params, no client fetch for initial data.
globs: ["app/**/*.tsx", "app/**/*.ts"]
alwaysApply: false
versions: { next: "15", react: "19" }
updated: 2026-12-14
tags: [nextjs, react]
---
- Default to Server Components; add `"use client"` only for state, effects or browser APIs.
- Fetch initial data in the server component that needs it, not in a client effect.
- Type route params and search params, and remember that they can be missing or malformed.
- Put `loading.tsx` and `error.tsx` next to routes that fetch data.
- Keep secrets and server-only code out of client components; mark server-only modules clearly.
- Use the framework's `Link` and `Image` components for navigation and images.
