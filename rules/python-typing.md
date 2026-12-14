---
title: Python type hints
description: Annotate public functions, use modern built-in generics, and run a type checker in CI.
globs: ["**/*.py"]
alwaysApply: false
versions: { python: "3.12" }
updated: 2026-12-14
tags: [python, types]
---
- Add type hints to every public function and method, including the return type.
- Write `list[int]`, `dict[str, int]` and `int | None`, not the old `typing.List` and `Optional` forms.
- Use `TypedDict`, `dataclass` or a model class for structured data instead of loose dicts.
- Use `Protocol` for what a function needs from an object instead of requiring a base class.
- Avoid `Any`. When it is truly needed, keep it local and say why.
- Run a type checker in CI and fix the errors; do not add blanket ignores.
