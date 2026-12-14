# AGENTS.md vs CLAUDE.md vs .cursor/rules: which file does each agent read?

| Agent | Project instruction file |
|---|---|
| Cursor | `.cursor/rules/*.mdc` (Project Rules) |
| Claude Code | `CLAUDE.md` (can import other files with `@path`) |
| GitHub Copilot | `.github/instructions/*.instructions.md` for path-specific rules |
| Gemini CLI | `GEMINI.md` |
| Many other agents | `AGENTS.md` |

`awesome-agent-rules` keeps one source per rule and writes each of these files, so the same rule reaches every agent your team uses. Claude Code gets a single `@AGENTS.md` line in `CLAUDE.md`, so the rules live in one place.
