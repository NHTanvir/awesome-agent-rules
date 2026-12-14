import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { isStale } from "./rules.js";
import type { Rule } from "./schema.js";

export const CATEGORY_ORDER = [
  "general",
  "security",
  "git",
  "docs",
  "testing",
  "typescript",
  "react",
  "nextjs",
  "node",
  "python",
  "go",
  "rust",
  "php",
  "api",
  "sql",
  "docker",
  "ci",
  "css",
  "a11y",
  "ai",
];

const NAMES: Record<string, string> = {
  a11y: "Accessibility",
  ai: "AI",
  api: "API",
  ci: "CI",
  css: "CSS",
  docker: "Docker",
  docs: "Documentation",
  django: "Django",
  fastapi: "FastAPI",
  general: "General",
  git: "Git",
  "github-actions": "GitHub Actions",
  go: "Go",
  http: "HTTP",
  next: "Next.js",
  nextjs: "Next.js",
  node: "Node.js",
  php: "PHP",
  playwright: "Playwright",
  postgresql: "PostgreSQL",
  pydantic: "Pydantic",
  python: "Python",
  react: "React",
  rust: "Rust",
  security: "Security",
  sql: "SQL",
  tailwindcss: "Tailwind CSS",
  testing: "Testing",
  typescript: "TypeScript",
  wcag: "WCAG",
  wordpress: "WordPress",
};

const pretty = (key: string): string => NAMES[key] ?? key.charAt(0).toUpperCase() + key.slice(1);

export function alignTables(text: string): string {
  const lines = text.split("\n");
  const out: string[] = [];
  let i = 0;
  let fenced = false;
  while (i < lines.length) {
    const line = lines[i] ?? "";
    if (line.startsWith("```")) fenced = !fenced;
    if (fenced || !line.startsWith("|")) {
      out.push(line);
      i++;
      continue;
    }
    const block: string[][] = [];
    while (i < lines.length && (lines[i] ?? "").startsWith("|")) {
      block.push(
        (lines[i] ?? "")
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((cell) => cell.trim()),
      );
      i++;
    }
    const widths =
      block[0]?.map((_, col) => Math.max(3, ...block.map((row) => (row[col] ?? "").length))) ?? [];
    for (const [index, row] of block.entries()) {
      const cells = widths.map((width, col) =>
        index === 1 ? "-".repeat(width) : (row[col] ?? "").padEnd(width),
      );
      out.push(`| ${cells.join(" | ")} |`);
    }
  }
  return out.join("\n");
}

export function renderReadme(rules: Rule[], root: string, now: Date): string {
  const part = (name: string): string => {
    const path = join(root, "readme", name);
    return existsSync(path) ? readFileSync(path, "utf8").trim() : "";
  };
  const groups = new Map<string, Rule[]>();
  for (const rule of rules) {
    const category = rule.tags[0] ?? "other";
    groups.set(category, [...(groups.get(category) ?? []), rule]);
  }
  const known = CATEGORY_ORDER.filter((c) => groups.has(c));
  const extra = [...groups.keys()].filter((c) => !CATEGORY_ORDER.includes(c)).sort();
  const categories = [...known, ...extra];
  const slug = (text: string): string =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, "")
      .replace(/ /g, "-");
  const contents = [
    ...categories.map(pretty),
    "For coding agents",
    "Docs",
    "Write a rule",
    "What this is not",
  ].map((title) => `- [${title}](#${slug(title)})`);
  const out = [
    part("head.md"),
    "",
    `**${rules.length} rules.**`,
    "",
    "## Contents",
    "",
    ...contents,
    "",
  ];
  for (const category of categories) {
    out.push(
      `## ${pretty(category)}`,
      "",
      "| Rule | What it does | Versions | Updated |",
      "|---|---|---|---|",
    );
    for (const rule of (groups.get(category) ?? []).sort((a, b) => a.name.localeCompare(b.name))) {
      const versions =
        Object.entries(rule.versions)
          .map(([k, v]) => `${k} ${v}`)
          .join(", ") || "any";
      const stale = isStale(rule, now) ? " **stale**" : "";
      out.push(
        `| [\`${rule.name}\`](rules/${rule.name}.md) | ${rule.description} | ${versions} | ${rule.updated}${stale} |`,
      );
    }
    out.push("");
  }
  out.push(part("tail.md"), "");
  return alignTables(out.join("\n"));
}
