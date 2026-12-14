import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { renderReadme } from "../src/readme.js";
import { isStale, lintRules, loadRules } from "../src/rules.js";
import { PACKAGE_ROOT, run } from "../src/run.js";
import { similarity } from "../src/similarity.js";
import { io, project, put, RULE, rule } from "./helpers.js";

const NOW = new Date("2026-12-14T00:00:00Z");

describe("lint", () => {
  test("duplicate gate flags similar rules", () => {
    const dir = project();
    const body =
      "- Default to Server Components and keep data fetching on the server for every route.\n- Add use client only for state.\n";
    put(dir, "one.md", RULE.replace(/- Default[\s\S]*$/, body));
    put(dir, "two.md", RULE.replace(/- Default[\s\S]*$/, `${body}- One extra line.\n`));
    const problems = lintRules(dir, NOW);
    expect(problems.some((p) => p.message.includes("similar; merge them"))).toBe(true);
  });

  test("different rules are not flagged", () => {
    const dir = project();
    put(dir, "one.md", RULE);
    put(
      dir,
      "two.md",
      RULE.replace(
        /- Default[\s\S]*$/,
        "- Name containers after the service they run.\n- Pin the image tag to a release.\n",
      ),
    );
    expect(lintRules(dir, NOW)).toEqual([]);
  });

  test("similarity scores identical text 1 and unrelated text 0", () => {
    expect(similarity("a b c d e f g", "a b c d e f g")).toBe(1);
    expect(similarity("a b c d e f g", "x y z w v u t")).toBe(0);
  });

  test("stale badge after 365 days", () => {
    const old = rule({ "2026-12-14": "2025-12-13" });
    expect(isStale(old, NOW)).toBe(true);
    expect(isStale(rule({ "2026-12-14": "2025-12-15" }), NOW)).toBe(false);
    const dir = project();
    put(dir, "old.md", RULE.replace("2026-12-14", "2025-01-01"));
    expect(lintRules(dir, NOW).some((p) => p.message.includes("stale"))).toBe(true);
    expect(renderReadme([old], PACKAGE_ROOT, NOW)).toMatch(/\d{4}-\d{2}-\d{2} \*\*stale\*\* \|/);
    expect(renderReadme([rule()], PACKAGE_ROOT, NOW)).not.toMatch(
      /\d{4}-\d{2}-\d{2} \*\*stale\*\* \|/,
    );
  });

  test("lint reports bad rules and exits 1", () => {
    const dir = project();
    put(dir, "bad.md", "no frontmatter");
    const t = io(project());
    expect(run(["lint", "--rules", dir], t.io)).toBe(1);
    expect(t.out.join("\n")).toContain("missing YAML frontmatter");
  });
});

describe("readme", () => {
  const rules = loadRules(join(PACKAGE_ROOT, "rules"));

  test("readme lists every rule", () => {
    const text = renderReadme(rules, PACKAGE_ROOT, NOW);
    for (const r of rules) expect(text).toContain(`rules/${r.name}.md`);
    expect(text).toContain("**30 rules.**");
  });

  test("a rule missing from the readme is detected", () => {
    const text = renderReadme(rules.slice(1), PACKAGE_ROOT, NOW);
    expect(text).not.toContain(`rules/${rules[0]?.name}.md`);
    expect(text).not.toBe(readFileSync(join(PACKAGE_ROOT, "README.md"), "utf8"));
  });

  test("committed README matches the rules (no drift)", () => {
    const t = io(PACKAGE_ROOT, NOW);
    expect(run(["readme", "--check"], t.io)).toBe(0);
  });

  test("all 30 shipped rules lint clean and are cc0-friendly", () => {
    expect(rules).toHaveLength(30);
    expect(lintRules(join(PACKAGE_ROOT, "rules"), NOW)).toEqual([]);
    expect(new Set(rules.map((r) => r.name)).size).toBe(30);
  });
});
