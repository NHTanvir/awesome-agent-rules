import { describe, expect, test } from "vitest";
import { parse } from "yaml";
import { copilotFile } from "../src/exporters/copilot.js";
import { cursorFile } from "../src/exporters/cursor.js";
import { exportRule } from "../src/exporters/index.js";
import { rule } from "./helpers.js";

const front = (text: string) => parse(text.split("---")[1] ?? "") as Record<string, unknown>;

describe("exporters", () => {
  test("cursor mdc frontmatter has only description, globs and alwaysApply", () => {
    const text = cursorFile(rule());
    expect(Object.keys(front(text))).toEqual(["description", "globs", "alwaysApply"]);
    expect(front(text)).toEqual({
      description: "A sample rule for tests.",
      globs: ["app/**/*.tsx", "app/**/*.ts"],
      alwaysApply: false,
    });
    expect(text).toContain("- Default to Server Components.");
  });

  test("cursor omits globs when a rule has none", () => {
    const text = cursorFile(rule({ 'globs: ["app/**/*.tsx", "app/**/*.ts"]\n': "" }));
    expect(Object.keys(front(text))).toEqual(["description", "alwaysApply"]);
  });

  test("copilot applyTo comes from globs, comma-joined", () => {
    expect(front(copilotFile(rule()))).toEqual({ applyTo: "app/**/*.tsx,app/**/*.ts" });
    expect(front(copilotFile(rule({ "alwaysApply: false": "alwaysApply: true" })))).toEqual({
      applyTo: "**",
    });
  });

  test("copilot frontmatter matches the documented plain-key form", () => {
    expect(copilotFile(rule())).toContain('\napplyTo: "app/**/*.tsx,app/**/*.ts"\n');
  });

  test("agents block shows an Applies to line and gemini mirrors it", () => {
    const ops = exportRule(rule(), ["agents", "gemini"]);
    expect(ops.map((op) => op.path)).toEqual(["AGENTS.md", "GEMINI.md"]);
    for (const op of ops) {
      expect(op.kind === "block" && op.content).toContain(
        "Applies to: `app/**/*.tsx`, `app/**/*.ts`",
      );
    }
  });

  test("always-apply rules skip the Applies to line", () => {
    const [op] = exportRule(rule({ "alwaysApply: false": "alwaysApply: true" }), ["agents"]);
    expect(op?.kind === "block" && op.content).not.toContain("Applies to");
  });

  test("each target writes where its agent reads", () => {
    const paths = exportRule(rule(), ["cursor", "agents", "claude", "copilot", "gemini"]).map(
      (op) => op.path,
    );
    expect(paths).toEqual([
      ".cursor/rules/sample-rule.mdc",
      "AGENTS.md",
      "CLAUDE.md",
      ".github/instructions/sample-rule.instructions.md",
      "GEMINI.md",
    ]);
  });
});
