import type { Rule } from "../schema.js";
import type { Op } from "./types.js";

export const IMPORT_LINE = "@AGENTS.md";

// Claude Code reads CLAUDE.md, which imports the rules from AGENTS.md.
export function exportClaude(_rule: Rule): Op[] {
  return [{ kind: "line", path: "CLAUDE.md", line: IMPORT_LINE }];
}
