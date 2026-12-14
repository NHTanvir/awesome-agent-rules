# How do I migrate .cursorrules to .cursor/rules/*.mdc?

The single `.cursorrules` file is the older format. Project Rules live in `.cursor/rules/` as one `.mdc` file per topic.

1. Split `.cursorrules` into topics: one file per language, framework or concern.
2. Create `.cursor/rules/<topic>.mdc` and start each with frontmatter:

```markdown
---
description: Server components first
globs: ["app/**/*.tsx"]
alwaysApply: false
---
```

3. Use `alwaysApply: true` only for rules that must be in every chat. Use `globs` for file-specific rules and `description` for rules the agent should pick when relevant.
4. Delete `.cursorrules` when you are done.

If you would rather not maintain the files by hand, pick rules from the list and run `npx awesome-agent-rules add <rule> --to cursor --write`.
