---
title: Code quality basics
description: Small functions, clear names, no dead code, and changes that stay inside the task.
alwaysApply: true
versions: {}
updated: 2026-12-14
tags: [general, quality]
---
- Keep functions short and single-purpose. Split a function when you need "and" to describe it.
- Name things for what they are. Avoid abbreviations that only you understand.
- Change only what the task needs. Do not reformat or rename unrelated code in the same change.
- Delete dead code instead of commenting it out. Version control keeps the history.
- Match the style of the surrounding code before applying your own preferences.
- Read the existing code before adding a new helper; reuse what is already there.
