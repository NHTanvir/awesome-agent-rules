import type { Rule } from "../schema.js";
import { type Op, section } from "./types.js";

export function exportAgents(rule: Rule): Op[] {
  return [{ kind: "block", path: "AGENTS.md", name: rule.name, content: section(rule) }];
}
