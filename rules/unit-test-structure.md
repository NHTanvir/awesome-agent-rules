---
title: Unit test structure
description: Arrange, act, assert in small tests with one reason to fail and clear names.
globs: ["**/*.test.*", "**/*_test.*", "**/test_*.py", "**/tests/**"]
alwaysApply: false
versions: {}
updated: 2026-12-14
tags: [testing, general]
---
- Shape each test as arrange, act, assert, separated by a blank line.
- Give a test one reason to fail. Several unrelated assertions belong in separate tests.
- Build test data with small helper functions, not large shared fixtures that hide what matters.
- Use a fake for slow or external parts, and a real object for everything else.
- Cover the boundary values: empty, one, many, the limit and just past it.
- Do not assert on log output or private functions.
