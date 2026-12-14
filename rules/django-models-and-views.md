---
title: Django models and views
description: Fat models and thin views, queries that avoid N+1, and migrations that are safe to deploy.
globs: ["**/models.py", "**/views.py", "**/migrations/*.py"]
alwaysApply: false
versions: { django: "5" }
updated: 2026-12-14
tags: [python, django]
---
- Keep business rules on the model or in a service module; keep views thin.
- Use `select_related` and `prefetch_related` to avoid one query per row in a loop.
- Add indexes for fields you filter or order by, and `unique` constraints for what must be unique.
- Never edit an applied migration. Add a new one.
- Make migrations safe for a running site: add nullable columns first, backfill, then tighten.
- Use the ORM's parameter handling. Never format values into raw SQL.
