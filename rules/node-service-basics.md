---
title: Node.js services
description: Read config once, handle shutdown signals, log as structured data, and keep the event loop free.
globs: ["**/*.js", "**/*.ts", "**/*.mjs"]
alwaysApply: false
versions: { node: "22" }
updated: 2026-12-14
tags: [node, backend]
---
- Read and validate environment configuration once at startup. Fail fast when something is missing.
- Handle SIGTERM: stop accepting work, finish what is running, then exit.
- Log structured JSON with a request id. Do not log secrets or full request bodies.
- Do not block the event loop with large synchronous work; move it to a worker.
- Use the built-in `node:` modules and the built-in test runner or fetch before adding a dependency.
- Set timeouts on every outgoing network request.
