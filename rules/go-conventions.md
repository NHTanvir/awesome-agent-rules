---
title: Go conventions
description: Handle every error, accept interfaces and return structs, and pass context first.
globs: ["**/*.go"]
alwaysApply: false
versions: { go: ">=1.22" }
updated: 2026-12-14
tags: [go, backend]
---
- Check every returned error. Wrap it with context using `fmt.Errorf("doing x: %w", err)`.
- Pass `context.Context` as the first parameter of functions that do I/O, and respect cancellation.
- Accept small interfaces defined where they are used, and return concrete types.
- Keep packages small and named for what they provide; avoid `util` and `common`.
- Do not start a goroutine without knowing how it will stop.
- Run `gofmt` and `go vet`, and write table-driven tests.
