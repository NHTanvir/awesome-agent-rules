import { describe, expect, test } from "vitest";
import { parseRule, RuleError } from "../src/schema.js";
import { RULE, rule } from "./helpers.js";

describe("rule schema", () => {
  test("parses a valid rule", () => {
    const parsed = rule();
    expect(parsed).toMatchObject({
      title: "Sample rule",
      versions: { next: "15" },
      updated: "2026-12-14",
    });
    expect(parsed.globs).toEqual(["app/**/*.tsx", "app/**/*.ts"]);
  });

  test("schema requires versions and updated", () => {
    expect(() => parseRule(RULE.replace('versions: { next: "15" }\n', ""), "r")).toThrow(
      /versions is required/,
    );
    expect(() => parseRule(RULE.replace("updated: 2026-12-14\n", ""), "r")).toThrow(
      /updated is required/,
    );
    expect(() => parseRule(RULE.replace("2026-12-14", "yesterday"), "r")).toThrow(
      /updated is required/,
    );
  });

  test("empty versions only allowed for general rules", () => {
    const empty = RULE.replace('{ next: "15" }', "{}");
    expect(() => parseRule(empty, "r")).toThrow(/unless the rule is tagged 'general'/);
    expect(parseRule(empty.replace("[nextjs]", "[general]"), "r").versions).toEqual({});
  });

  test("rejects unknown keys, bad names, empty bodies and missing frontmatter", () => {
    expect(() => parseRule(RULE.replace("tags:", "colour: red\ntags:"), "r")).toThrow(
      /unknown key/,
    );
    expect(() => parseRule(RULE, "Bad_Name")).toThrow(RuleError);
    expect(() => parseRule(RULE.replace(/- Default[\s\S]*$/, ""), "r")).toThrow(/body is empty/);
    expect(() => parseRule("no frontmatter", "r")).toThrow(/missing YAML frontmatter/);
    expect(() => parseRule("---\na: [oops\n---\nbody", "r")).toThrow(/invalid YAML/);
  });

  test("tags and globs are validated", () => {
    expect(() => parseRule(RULE.replace("[nextjs]", "[]"), "r")).toThrow(/tags must be/);
    expect(() => parseRule(RULE.replace('["app/**/*.tsx", "app/**/*.ts"]', "[1]"), "r")).toThrow(
      /globs must be/,
    );
    expect(() => parseRule(RULE.replace("alwaysApply: false", "alwaysApply: maybe"), "r")).toThrow(
      /alwaysApply/,
    );
  });
});
