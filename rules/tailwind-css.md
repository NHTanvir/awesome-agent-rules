---
title: Tailwind CSS
description: Compose utilities in components, avoid arbitrary values, and use design tokens for repeated values.
globs: ["**/*.tsx", "**/*.jsx", "**/*.html", "**/*.css"]
alwaysApply: false
versions: { tailwindcss: "4" }
updated: 2026-12-14
tags: [css, frontend]
---
- Build repeated patterns as components, not with `@apply` copies scattered around.
- Define colours, spacing and fonts as theme tokens and use those names in classes.
- Avoid arbitrary values such as `w-[137px]`. If you need one often, add a token.
- Build mobile first: unprefixed classes for small screens, prefixes for larger ones.
- Never build class names by joining strings at run time; the compiler cannot find them.
- Keep class lists readable by using a formatter plugin to sort them.
