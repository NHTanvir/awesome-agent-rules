import { stringify } from "yaml";
import type { Rule } from "../schema.js";
import { marker, type Op } from "./types.js";

export function applyTo(rule: Rule): string {
  return rule.alwaysApply || rule.globs.length === 0 ? "**" : rule.globs.join(",");
}

export function copilotFile(rule: Rule): string {
  const yaml = stringify(
    { applyTo: applyTo(rule) },
    { lineWidth: 0, defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN" },
  );
  return `---\n${yaml}---\n\n${marker(rule)}\n\n# ${rule.title}\n\n${rule.body}\n`;
}

export function exportCopilot(rule: Rule): Op[] {
  return [
    {
      kind: "file",
      path: `.github/instructions/${rule.name}.instructions.md`,
      content: copilotFile(rule),
      marker: marker(rule),
    },
  ];
}
