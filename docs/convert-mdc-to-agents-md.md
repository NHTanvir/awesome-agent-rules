# How do I convert .mdc rules to AGENTS.md?

A Cursor `.mdc` file is Markdown with a frontmatter block (`description`, `globs`, `alwaysApply`). To convert it by hand:

1. Copy the body into `AGENTS.md` under a heading.
2. Replace the `globs` with a line such as "Applies to: `app/**/*.tsx`", since `AGENTS.md` has no frontmatter.
3. Wrap the section in markers so you can update or remove it later:

```markdown
<!-- aar:start nextjs-app-router -->
## Next.js App Router

Applies to: `app/**/*.tsx`

- Default to Server Components.
<!-- aar:end nextjs-app-router -->
```

`awesome-agent-rules add <rule> --to agents --write` does exactly this, and running it again changes nothing. Text outside the markers is never touched.
