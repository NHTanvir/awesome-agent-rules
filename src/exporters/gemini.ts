import type { Rule } from "../schema.js";
import { type Op, section } from "./types.js";

export function exportGemini(rule: Rule): Op[] {
  return [{ kind: "block", path: "GEMINI.md", name: rule.name, content: section(rule) }];
}
