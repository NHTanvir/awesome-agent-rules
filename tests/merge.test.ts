import { describe, expect, test } from "vitest";
import { ensureLine, hasBlocks, removeBlock, upsertBlock } from "../src/merge.js";

describe("merge", () => {
  test("agents block upsert is idempotent", () => {
    const once = upsertBlock("# Guide\n", "a", "## A\n\n- one");
    expect(upsertBlock(once, "a", "## A\n\n- one")).toBe(once);
  });

  test("upsert replaces the block when the content changes", () => {
    const once = upsertBlock("# Guide\n", "a", "- one");
    const twice = upsertBlock(once, "a", "- two");
    expect(twice).toContain("- two");
    expect(twice).not.toContain("- one");
    expect(twice.match(/aar:start a/g)).toHaveLength(1);
  });

  test("merge keeps user text outside the markers", () => {
    const user = "# Mine\n\nKeep this paragraph.\n\n## Also mine\n\n- keep\n";
    const merged = upsertBlock(upsertBlock(user, "a", "- one"), "b", "- two");
    expect(merged.startsWith(user.trimEnd())).toBe(true);
    const removed = removeBlock(removeBlock(merged, "a"), "b");
    expect(removed).toBe(user);
  });

  test("remove deletes only the marked block", () => {
    const text = upsertBlock(upsertBlock("intro\n", "a", "- A"), "b", "- B");
    const result = removeBlock(text, "a");
    expect(result).toContain("aar:start b");
    expect(result).not.toContain("aar:start a");
    expect(result).toContain("intro");
  });

  test("removing the only content leaves an empty string", () => {
    expect(removeBlock(upsertBlock("", "a", "- A"), "a")).toBe("");
    expect(hasBlocks(upsertBlock("", "a", "- A"))).toBe(true);
  });

  test("claude import line is added once", () => {
    const once = ensureLine("# Claude notes\n", "@AGENTS.md");
    expect(ensureLine(once, "@AGENTS.md")).toBe(once);
    expect(once.match(/@AGENTS\.md/g)).toHaveLength(1);
    expect(ensureLine("", "@AGENTS.md")).toBe("@AGENTS.md\n");
  });

  test("crlf is preserved", () => {
    const crlf = "# Guide\r\n\r\nMine.\r\n";
    const merged = upsertBlock(crlf, "a", "## A\n\n- one");
    expect(merged.replace(/\r\n/g, "")).not.toContain("\n");
    expect(merged.startsWith(crlf.trimEnd())).toBe(true);
    expect(upsertBlock(merged, "a", "## A\n\n- one")).toBe(merged);
    expect(removeBlock(merged, "a")).toBe(crlf);
    expect(ensureLine(crlf, "@AGENTS.md").replace(/\r\n/g, "")).not.toContain("\n");
  });
});
