---
title: FastAPI endpoints
description: Typed request and response models, dependencies for shared logic, and async only where it helps.
globs: ["**/routers/**/*.py", "**/api/**/*.py", "**/main.py"]
alwaysApply: false
versions: { fastapi: ">=0.100", pydantic: "2" }
updated: 2026-12-14
tags: [python, fastapi]
---
- Declare request and response models with Pydantic. Set `response_model` so internal fields never leak.
- Put shared logic such as auth and database sessions in dependencies, not in each handler.
- Use `async def` only when the body awaits something; a blocking call inside it stalls every request.
- Raise `HTTPException` with a clear status and message for expected failures.
- Group endpoints in routers by resource and give each a tag.
- Write tests with the test client and override dependencies instead of patching internals.
