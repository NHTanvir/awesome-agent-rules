import type { Rule } from "../schema.js";
import { exportAgents } from "./agents.js";
import { exportClaude } from "./claude.js";
import { exportCopilot } from "./copilot.js";
import { exportCursor } from "./cursor.js";
import { exportGemini } from "./gemini.js";
import type { Op, Target } from "./types.js";

const EXPORTERS: Record<Target, (rule: Rule) => Op[]> = {
  cursor: exportCursor,
  agents: exportAgents,
  claude: exportClaude,
  copilot: exportCopilot,
  gemini: exportGemini,
};

export function exportRule(rule: Rule, targets: Target[]): Op[] {
  const ops = targets.flatMap((target) => EXPORTERS[target](rule));
  const seen = new Set<string>();
  return ops.filter((op) => {
    const key = `${op.kind}:${op.path}:${"name" in op ? op.name : ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export { type Op, TARGETS, type Target } from "./types.js";
