# How do I scope Copilot instructions to some files (applyTo)?

Put an instructions file in `.github/instructions/` whose name ends in `.instructions.md`, and start it with an `applyTo` glob:

```markdown
---
applyTo: "app/**/*.tsx,app/**/*.ts"
---
```

Separate several patterns with commas. `**` matches every file. `awesome-agent-rules` builds `applyTo` from a rule's `globs` (joined with commas), and writes `**` for rules marked `alwaysApply: true`.

Path-specific instructions are used by Copilot features that support them. Check GitHub's documentation for where they apply today.
