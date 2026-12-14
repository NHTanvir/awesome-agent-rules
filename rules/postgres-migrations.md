---
title: PostgreSQL migrations
description: Make schema changes that can run on a live database without long locks.
globs: ["**/migrations/**", "**/*.sql"]
alwaysApply: false
versions: { postgresql: ">=14" }
updated: 2026-12-14
tags: [sql, postgres]
---
- Add a column as nullable or with a constant default, backfill in batches, then add the constraint.
- Create indexes with `CREATE INDEX CONCURRENTLY` on tables that are in use.
- Add foreign keys and checks as `NOT VALID`, then validate them in a separate step.
- Never rename or drop a column in the same release that stops using it. Split it into two releases.
- Set a `lock_timeout` so a blocked migration fails instead of queueing every query behind it.
- Write the rollback step, or state clearly that the change cannot be rolled back.
