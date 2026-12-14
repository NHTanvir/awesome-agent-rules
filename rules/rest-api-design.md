---
title: REST API design
description: Predictable resources, correct status codes, consistent errors, and pagination from the start.
globs: ["**/routes/**", "**/api/**", "**/controllers/**"]
alwaysApply: false
versions: { http: "1.1" }
updated: 2026-12-14
tags: [api, backend]
---
- Name resources with plural nouns and use HTTP methods for the action: `GET /orders/42`, not `GET /getOrder`.
- Return the right status code: 201 for created, 204 for no content, 400 for bad input, 401 or 403 for access, 404 for missing, 409 for conflicts.
- Use one error shape everywhere with a stable code, a message and optional field details.
- Paginate every list endpoint, with a default and a maximum page size.
- Make PUT and DELETE idempotent. Accept an idempotency key for risky POST requests.
- Version the API in a way that lets old clients keep working.
