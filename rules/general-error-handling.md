---
title: Error handling
description: Fail loudly with useful messages, handle errors where you can act on them, never swallow them.
alwaysApply: false
versions: {}
updated: 2026-12-14
tags: [general, errors]
---
- Handle an error where you can do something useful about it; otherwise let it propagate with added context.
- Never use an empty catch block. Log, rethrow or return a value that tells the caller what failed.
- Error messages say what failed, with which input, and what to try next.
- Validate input at the edge of the program and trust it inside.
- Clean up resources in a finally block or with the language's scoped-resource feature.
- Do not use exceptions for normal control flow.
