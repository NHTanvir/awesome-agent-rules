---
title: SQL queries
description: Explicit columns, parameters not string joins, and an index for every filter you rely on.
globs: ["**/*.sql"]
alwaysApply: false
versions: {}
updated: 2026-12-14
tags: [sql, database, general]
---
- Select the columns you need. Avoid `SELECT *` in application code.
- Pass values as parameters. Never join user input into the query text.
- Add `ORDER BY` whenever the order matters, and `LIMIT` for anything that can grow.
- Check the plan with `EXPLAIN` before shipping a query on a large table.
- Use `JOIN` conditions explicitly and watch for accidental row multiplication.
- Wrap changes that must succeed together in a transaction.
