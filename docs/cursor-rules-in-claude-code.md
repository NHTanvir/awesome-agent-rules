# How do I use Cursor rules in Claude Code?

Claude Code reads `CLAUDE.md`, not `.cursor/rules/`. Two ways to share rules:

1. Move the rule text into `AGENTS.md` and add the line `@AGENTS.md` to `CLAUDE.md`. Claude Code imports the file.
2. Use `awesome-agent-rules`, which does this for you:

```bash
npx awesome-agent-rules add nextjs-app-router --to cursor,claude --write
```

This writes the Cursor `.mdc` rule, adds the rule as a marked section in `AGENTS.md`, and adds `@AGENTS.md` to `CLAUDE.md` once. Cursor-only fields such as `globs` become an "Applies to:" line in `AGENTS.md`.
