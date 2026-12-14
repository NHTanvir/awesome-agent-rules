---
title: Next.js server actions and route handlers
description: Validate and authorise every server action and route handler as if it were a public API.
globs: ["app/**/actions.ts", "app/**/route.ts", "app/**/*.ts"]
alwaysApply: false
versions: { next: "15" }
updated: 2026-12-14
tags: [nextjs, security]
---
- A server action is a public endpoint. Check who is calling and whether they may do this, every time.
- Validate all input with a schema before using it. Do not trust form data or JSON bodies.
- Return typed results for expected failures; throw only for bugs.
- Revalidate the cache paths or tags that your change affects.
- Keep route handlers thin and move logic into plain functions that you can test.
- Never return secrets, internal ids or stack traces to the client.
