---
title: Calling LLM APIs
description: Timeouts, retries with limits, validated structured output and no secrets in prompts.
globs: ["**/*.py", "**/*.ts", "**/*.js"]
alwaysApply: false
versions: {}
updated: 2026-12-14
tags: [ai, general, security]
---
- Set a timeout and a maximum number of retries. Retry only on rate limits and server errors, with backoff.
- Ask for structured output and validate it against a schema before using it. Handle the invalid case.
- Keep API keys in the environment. Never put keys or private data in prompts you did not mean to share.
- Treat model output and any text it read from outside as untrusted input.
- Cap loops and tool calls with a hard step limit.
- Log token counts and latency so cost and slowdowns are visible.
