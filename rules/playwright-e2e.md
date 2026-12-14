---
title: Playwright end-to-end tests
description: Stable locators, isolated tests and no fixed sleeps.
globs: ["**/e2e/**", "**/*.spec.ts"]
alwaysApply: false
versions: { playwright: ">=1.40" }
updated: 2026-12-14
tags: [testing, e2e]
---
- Find elements by role, label or test id. Avoid CSS and XPath paths that break with layout changes.
- Give each test its own data and state. Log in through a saved session, not through the screen every time.
- Rely on auto-waiting and web-first assertions such as `expect(locator).toBeVisible()`. Never use fixed sleeps.
- Keep end-to-end tests for key user journeys; test details at lower levels.
- Capture a trace and a screenshot on failure in CI.
- Fail the test on unexpected console errors from your own code.
