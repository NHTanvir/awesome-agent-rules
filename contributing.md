# Contributing

Add or change a rule in `rules/<name>.md`; never edit the generated README by hand.

1. Write the rule with all required frontmatter: `title`, `description`, `versions`, `updated`, `tags`.
2. Keep it to the point: short bullets that an agent can follow, in your own words.
3. Run `npm run build && node lib/cli.js lint`. A rule that is 80 percent similar to another fails the duplicate check; merge them instead.
4. Run `node lib/cli.js readme` to regenerate the README, then `npm test`.
5. Rules are CC0 1.0. By contributing you agree to release your rule under it.
