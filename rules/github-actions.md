---
title: GitHub Actions workflows
description: Least-privilege tokens, pinned actions, caching and no untrusted input in shell commands.
globs: [".github/workflows/*.yml", ".github/workflows/*.yaml"]
alwaysApply: false
versions: { github-actions: "2" }
updated: 2026-12-14
tags: [ci, devops, security]
---
- Set `permissions` at the top of the workflow to the minimum, usually `contents: read`.
- Pin third-party actions to a full commit SHA, and keep them updated with a bot.
- Never put `${{ github.event.* }}` text from issues or pull requests straight into a `run` step. Pass it through an environment variable.
- Cache dependencies, set `timeout-minutes` and cancel superseded runs with `concurrency`.
- Use a matrix for the versions and systems you support.
- Keep secrets out of logs and do not expose them to workflows from forks.
