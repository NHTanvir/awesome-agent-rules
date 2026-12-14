---
title: Comments and documentation
description: Comment the why, keep docs next to the code, and update them in the same change.
alwaysApply: false
versions: {}
updated: 2026-12-14
tags: [docs, general]
---
- Comment why something is done, not what the line does. If the what needs a comment, rename or simplify.
- Keep a comment to one line where you can.
- Update the README and docs in the same change that makes them wrong.
- Document public functions with their inputs, outputs and failure cases.
- Put runnable examples in docs, and check that they still run.
- Remove a comment when the code under it changes and the comment is no longer true.
