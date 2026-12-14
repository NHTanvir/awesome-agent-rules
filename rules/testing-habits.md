---
title: Testing habits
description: Test behaviour not implementation, keep tests fast and independent, and add a test with every bug fix.
alwaysApply: false
versions: {}
updated: 2026-12-14
tags: [testing, general]
---
- When you fix a bug, first write a test that fails because of it, then fix it.
- Test what the code does for its callers, not how it does it internally.
- Keep each test independent. No test may rely on another test having run.
- Control time, randomness and the network in tests; do not depend on them.
- A test name states the situation and the expected result.
- Do not weaken or delete a failing test to make a build pass. Find out why it fails.
