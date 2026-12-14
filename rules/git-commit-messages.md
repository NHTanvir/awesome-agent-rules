---
title: Commit messages
description: Short imperative subject, a body that explains why, and one logical change per commit.
alwaysApply: false
versions: {}
updated: 2026-12-14
tags: [git, workflow, general]
---
- Write the subject in the imperative mood, at most 72 characters: "Fix cache key for guest users".
- Use the body to say why the change was needed, not to repeat the diff.
- Make one logical change per commit so it can be reviewed and reverted alone.
- Reference the issue a commit fixes in the message, not in the branch name.
- Do not commit generated files, secrets or local editor settings.
- Never rewrite history that has already been pushed and shared.
