## For coding agents

```
Project rules come from awesome-agent-rules; edit rules/<name>.md upstream, not the generated files.
Add a rule: npx awesome-agent-rules add <rule> --to cursor,agents,claude,copilot
Sections between <!-- aar:start NAME --> and <!-- aar:end NAME --> in AGENTS.md are generated.
```

## Docs

- [Use Cursor rules in Claude Code](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/cursor-rules-in-claude-code.md) - Share rules between Cursor and Claude Code.
- [Convert .mdc rules to AGENTS.md](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/convert-mdc-to-agents-md.md) - Move a Cursor rule into AGENTS.md by hand or with one command.
- [AGENTS.md, CLAUDE.md and .cursor/rules](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/which-file-does-each-agent-read.md) - Which file each agent reads.
- [Scope Copilot instructions with applyTo](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/copilot-applyto.md) - Apply instructions to some files only.
- [Migrate .cursorrules to .cursor/rules](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/migrate-cursorrules.md) - Split the old single file into .mdc rules.
- [Compared with awesome-cursorrules](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/vs-awesome-cursorrules.md) - An honest comparison.

## Write a rule

Add `rules/<name>.md`:

```markdown
---
title: Next.js App Router
description: Server components first, typed route params, no client fetch for initial data.
globs: ["app/**/*.tsx", "app/**/*.ts"]
alwaysApply: false
versions: { next: "15", react: "19" }
updated: 2026-12-14
tags: [nextjs, react]
---
- Default to Server Components; add "use client" only for state, effects or browser APIs.
```

`title`, `description`, `versions`, `updated` and `tags` are required. The first tag is the README category. `versions` may be empty only for rules tagged `general`. Then run:

```bash
npm run build
node lib/cli.js lint        # schema, duplicates (similarity 0.8 or more fail), stale rules
node lib/cli.js readme      # regenerate this README
```

See [contributing.md](contributing.md).

## What this is not

Not hundreds of rules (30 reviewed ones), not skills or subagent formats, not an LLM rule generator, not a website, and no sponsor slots. Windsurf, Cline and other formats come later.
