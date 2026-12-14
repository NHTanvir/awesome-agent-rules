---
title: Accessible HTML
description: Use real elements, label every control, keep keyboard focus visible and do not rely on colour alone.
globs: ["**/*.html", "**/*.tsx", "**/*.jsx", "**/*.vue"]
alwaysApply: false
versions: { wcag: "2.2" }
updated: 2026-12-14
tags: [a11y, frontend]
---
- Use the right element: `button` for actions, `a` for navigation, headings in order, lists for lists.
- Give every form control a visible label tied to it, and every image meaningful or empty alt text.
- Make every interactive thing reachable and usable with the keyboard, and keep the focus outline visible.
- Do not use colour as the only signal, and keep text contrast at least 4.5 to 1.
- Use ARIA only when no native element does the job, and never to contradict the native meaning.
- Announce dynamic changes such as errors with a live region.
