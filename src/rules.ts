import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseRule, type Rule, RuleError } from "./schema.js";
import { similarity } from "./similarity.js";

export const DUPLICATE_THRESHOLD = 0.8;
export const STALE_DAYS = 365;

export function loadRules(dir: string): Rule[] {
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .sort()
    .map((file) => parseRule(readFileSync(join(dir, file), "utf8"), file.replace(/\.md$/, "")));
}

export function isStale(rule: Rule, now: Date): boolean {
  const age = now.getTime() - new Date(`${rule.updated}T00:00:00Z`).getTime();
  return age > STALE_DAYS * 86_400_000;
}

export interface LintProblem {
  rule: string;
  message: string;
}

export function countRules(dir: string): number {
  return readdirSync(dir).filter((file) => file.endsWith(".md")).length;
}

export function lintRules(dir: string, now: Date = new Date()): LintProblem[] {
  const problems: LintProblem[] = [];
  const rules: Rule[] = [];
  const files = readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .sort();
  for (const file of files) {
    const name = file.replace(/\.md$/, "");
    try {
      rules.push(parseRule(readFileSync(join(dir, file), "utf8"), name));
    } catch (error) {
      if (!(error instanceof RuleError)) throw error;
      problems.push({ rule: name, message: error.message });
    }
  }
  for (let i = 0; i < rules.length; i++) {
    for (let j = i + 1; j < rules.length; j++) {
      const [a, b] = [rules[i], rules[j]];
      if (!a || !b) continue;
      const score = similarity(a.body, b.body);
      if (score >= DUPLICATE_THRESHOLD) {
        problems.push({
          rule: a.name,
          message: `${a.name} and ${b.name} are ${score.toFixed(2)} similar; merge them into one rule`,
        });
      }
    }
  }
  for (const rule of rules) {
    if (isStale(rule, now)) {
      problems.push({
        rule: rule.name,
        message: `${rule.name} was last updated ${rule.updated} (stale)`,
      });
    }
  }
  return problems;
}
