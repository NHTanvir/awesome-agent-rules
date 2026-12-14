import { describe, expect, test } from "vitest";
import { run } from "../src/run.js";
import { exists, io, project, put, read } from "./helpers.js";

const rulesArg = (dir: string) => ["--rules", dir];

async function setup() {
  const rules = project();
  const { RULE } = await import("./helpers.js");
  put(rules, "sample-rule.md", RULE);
  return rules;
}

describe("add and remove", () => {
  test("dry run writes nothing", async () => {
    const rules = await setup();
    const cwd = project();
    const t = io(cwd);
    expect(
      run(
        ["add", "sample-rule", "--to", "cursor,agents,claude,copilot,gemini", ...rulesArg(rules)],
        t.io,
      ),
    ).toBe(0);
    for (const name of [".cursor", "AGENTS.md", "CLAUDE.md", ".github", "GEMINI.md"])
      expect(exists(cwd, name)).toBe(false);
    expect(t.out.join("\n")).toContain("Dry run: nothing was written");
    expect(t.out[0]).toMatch(/^would create/);
  });

  test("--write creates every file, and a second run changes nothing", async () => {
    const rules = await setup();
    const cwd = project();
    const args = [
      "add",
      "sample-rule",
      "--to",
      "cursor,agents,claude,copilot,gemini",
      "--write",
      ...rulesArg(rules),
    ];
    expect(run(args, io(cwd).io)).toBe(0);
    const files = [
      ".cursor/rules/sample-rule.mdc",
      "AGENTS.md",
      "CLAUDE.md",
      ".github/instructions/sample-rule.instructions.md",
      "GEMINI.md",
    ];
    const first = files.map((f) => read(cwd, f));
    const second = io(cwd);
    run(args, second.io);
    expect(files.map((f) => read(cwd, f))).toEqual(first);
    expect(second.out.filter((l) => l.startsWith("unchanged"))).toHaveLength(5);
  });

  test("claude target also writes AGENTS.md and imports it once", async () => {
    const rules = await setup();
    const cwd = project(["CLAUDE.md"]);
    run(["add", "sample-rule", "--to", "claude", "--write", ...rulesArg(rules)], io(cwd).io);
    run(["add", "sample-rule", "--to", "claude", "--write", ...rulesArg(rules)], io(cwd).io);
    expect(read(cwd, "CLAUDE.md").match(/@AGENTS\.md/g)).toHaveLength(1);
    expect(read(cwd, "CLAUDE.md")).toContain("Use the staging database.");
    expect(read(cwd, "AGENTS.md")).toContain("aar:start sample-rule");
  });

  test("existing AGENTS.md keeps the user text and remove restores it", async () => {
    const rules = await setup();
    const cwd = project(["AGENTS.md"]);
    const original = read(cwd, "AGENTS.md");
    run(["add", "sample-rule", "--to", "agents", "--write", ...rulesArg(rules)], io(cwd).io);
    expect(read(cwd, "AGENTS.md")).toContain("Always run the linter first.");
    run(["remove", "sample-rule", "--to", "agents", "--write", ...rulesArg(rules)], io(cwd).io);
    expect(read(cwd, "AGENTS.md")).toBe(original);
  });

  test("remove deletes only generated files and keeps files you wrote", async () => {
    const rules = await setup();
    const cwd = project();
    run(
      ["add", "sample-rule", "--to", "cursor,copilot", "--write", ...rulesArg(rules)],
      io(cwd).io,
    );
    run(
      ["remove", "sample-rule", "--to", "cursor,copilot", "--write", ...rulesArg(rules)],
      io(cwd).io,
    );
    expect(exists(cwd, ".cursor/rules/sample-rule.mdc")).toBe(false);
    put(cwd, ".cursor/rules/sample-rule.mdc", "my own rule");
    const t = io(cwd);
    run(["add", "sample-rule", "--to", "cursor", "--write", ...rulesArg(rules)], t.io);
    expect(read(cwd, ".cursor/rules/sample-rule.mdc")).toBe("my own rule");
    expect(t.out[0]).toMatch(/^skip/);
    run(["remove", "sample-rule", "--to", "cursor", "--write", ...rulesArg(rules)], io(cwd).io);
    expect(read(cwd, ".cursor/rules/sample-rule.mdc")).toBe("my own rule");
  });

  test("removing the last block from a generated AGENTS.md deletes the file", async () => {
    const rules = await setup();
    const cwd = project();
    run(["add", "sample-rule", "--to", "agents", "--write", ...rulesArg(rules)], io(cwd).io);
    run(["remove", "sample-rule", "--to", "agents", "--write", ...rulesArg(rules)], io(cwd).io);
    expect(exists(cwd, "AGENTS.md")).toBe(false);
  });

  test("crlf AGENTS.md stays crlf after add and remove", async () => {
    const rules = await setup();
    const cwd = project();
    const original = "# Guide\r\n\r\nMine.\r\n";
    put(cwd, "AGENTS.md", original);
    run(["add", "sample-rule", "--to", "agents", "--write", ...rulesArg(rules)], io(cwd).io);
    expect(read(cwd, "AGENTS.md").replace(/\r\n/g, "")).not.toContain("\n");
    run(["remove", "sample-rule", "--to", "agents", "--write", ...rulesArg(rules)], io(cwd).io);
    expect(read(cwd, "AGENTS.md")).toBe(original);
  });

  test("usage errors", async () => {
    const rules = await setup();
    const t = io(project());
    expect(run(["add", "sample-rule", ...rulesArg(rules)], t.io)).toBe(2);
    expect(run(["add", "sample-rule", "--to", "vim", ...rulesArg(rules)], t.io)).toBe(2);
    expect(run(["add", "nope", "--to", "cursor", ...rulesArg(rules)], t.io)).toBe(1);
    expect(run(["add", "--to", "cursor", ...rulesArg(rules)], t.io)).toBe(1);
    expect(run(["frobnicate"], t.io)).toBe(2);
    expect(run([], t.io)).toBe(2);
    expect(run(["--help"], t.io)).toBe(0);
  });
});
