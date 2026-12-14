import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type Io, PACKAGE_ROOT } from "../src/run.js";
import { parseRule, type Rule } from "../src/schema.js";

export const FIXTURES = join(import.meta.dirname, "fixtures");

export const RULE = `---
title: Sample rule
description: A sample rule for tests.
globs: ["app/**/*.tsx", "app/**/*.ts"]
alwaysApply: false
versions: { next: "15" }
updated: 2026-12-14
tags: [nextjs]
---
- Default to Server Components.
- Keep data fetching on the server.
`;

export const rule = (overrides: Record<string, string> = {}): Rule => {
  let text = RULE;
  for (const [from, to] of Object.entries(overrides)) text = text.replace(from, to);
  return parseRule(text, "sample-rule");
};

export const tmp = (): string => mkdtempSync(join(tmpdir(), "aar-"));

export function project(files: string[] = []): string {
  const dir = tmp();
  for (const name of files) copyFileSync(join(FIXTURES, name), join(dir, name));
  return dir;
}

export const read = (dir: string, name: string): string => readFileSync(join(dir, name), "utf8");
export const exists = (dir: string, name: string): boolean => existsSync(join(dir, name));
export const put = (dir: string, name: string, text: string): void => {
  mkdirSync(join(dir, name, ".."), { recursive: true });
  writeFileSync(join(dir, name), text);
};

export function io(cwd: string, now = new Date("2026-12-14T00:00:00Z")) {
  const out: string[] = [];
  const err: string[] = [];
  const value: Io = {
    out: (t) => out.push(t),
    err: (t) => err.push(t),
    cwd,
    root: PACKAGE_ROOT,
    now,
  };
  return { io: value, out, err };
}
