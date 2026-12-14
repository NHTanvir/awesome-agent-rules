# Awesome Agent Rules [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> Curated, versioned coding rules you add to any project with one command, in the native format of every agent your team uses.

Awesome Cursor rules, AGENTS.md and Copilot instructions from one source. Write a rule once and export it as a Cursor rule, a marked section in AGENTS.md, a Claude Code import, a GitHub Copilot instruction file and a GEMINI.md section. Free to use under CC0 1.0.

```bash
# see what would be written (dry run is the default)
npx awesome-agent-rules add nextjs-app-router --to cursor,agents,claude,copilot

# write it
npx awesome-agent-rules add nextjs-app-router --to cursor,agents,claude,copilot --write

# take it out again, removing only what was generated
npx awesome-agent-rules remove nextjs-app-router --to cursor,agents,claude,copilot --write
```

| Agent | File written | Notes |
|---|---|---|
| Cursor | `.cursor/rules/<rule>.mdc` | `description`, `globs`, `alwaysApply` |
| Any agent that reads AGENTS.md | `AGENTS.md` | one section between `<!-- aar:start NAME -->` and `<!-- aar:end NAME -->` |
| Claude Code | `CLAUDE.md` | a single `@AGENTS.md` import line, added once; `--to claude` also writes AGENTS.md |
| GitHub Copilot | `.github/instructions/<rule>.instructions.md` | `applyTo` is built from the rule's globs |
| Gemini CLI | `GEMINI.md` | one marked section per rule |

Adding a rule again changes nothing. Text you wrote outside the markers is never touched, and Windows line endings are kept.

Each rule lists the versions it was written for and the date it was last checked. A rule not updated for 12 months is marked **stale**.
