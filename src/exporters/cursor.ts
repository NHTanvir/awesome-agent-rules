import { stringify } from "yaml";
import type { Rule } from "../schema.js";
import { marker, type Op } from "./types.js";

export function cursorFile(rule: Rule): string {
  const front: Record<string, unknown> = { description: rule.description };
  if (rule.globs.length) front.globs = rule.globs;
  front.alwaysApply = rule.alwaysApply;
  const yaml = stringify(front, {
    lineWidth: 0,
    defaultStringType: "QUOTE_DOUBLE",
    defaultKeyType: "PLAIN",
  });
  return `---\n${yaml}---\n\n${marker(rule)}\n\n${rule.body}\n`;
}

export function exportCursor(rule: Rule): Op[] {
  return [
    {
      kind: "file",
      path: `.cursor/rules/${rule.name}.mdc`,
      content: cursorFile(rule),
      marker: marker(rule),
    },
  ];
}
