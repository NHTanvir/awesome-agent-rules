---
title: Python style
description: Readable, idiomatic Python following PEP 8, with explicit imports and context managers.
globs: ["**/*.py"]
alwaysApply: false
versions: { python: "3.12" }
updated: 2026-12-14
tags: [python, style]
---
- Follow PEP 8 and let the formatter decide layout. Do not hand-format.
- Use f-strings, comprehensions for simple transforms and `pathlib` for paths.
- Open files and connections with `with` so they always close.
- Import what you use by name from specific modules. Do not use `from x import *`.
- Do not use mutable default arguments. Use `None` and create the value inside.
- Raise specific exceptions, and catch the narrowest type you can handle.
