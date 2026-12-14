import { parse } from "yaml";

export interface Rule {
  name: string;
  title: string;
  description: string;
  globs: string[];
  alwaysApply: boolean;
  versions: Record<string, string>;
  updated: string;
  tags: string[];
  source?: string;
  body: string;
}

const ALLOWED = new Set([
  "title",
  "description",
  "globs",
  "alwaysApply",
  "versions",
  "updated",
  "tags",
  "source",
]);
const NAME = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export class RuleError extends Error {}

export function parseRule(text: string, name: string): Rule {
  const fail = (message: string): never => {
    throw new RuleError(`${name}: ${message}`);
  };
  if (!NAME.test(name)) fail("file name must be lowercase kebab-case");
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  if (!match) return fail("missing YAML frontmatter");
  let meta: unknown;
  try {
    meta = parse(match[1] ?? "");
  } catch (error) {
    return fail(`invalid YAML: ${(error as Error).message}`);
  }
  if (typeof meta !== "object" || meta === null || Array.isArray(meta)) {
    return fail("frontmatter must be a mapping");
  }
  const record = meta as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (!ALLOWED.has(key)) fail(`unknown key '${key}'`);
  }
  const { title, description, globs = [], alwaysApply = false, versions, tags } = record;
  const updatedRaw = record.updated;
  const updated = updatedRaw instanceof Date ? updatedRaw.toISOString().slice(0, 10) : updatedRaw;
  if (typeof title !== "string" || !title.trim()) fail("title is required");
  if (typeof description !== "string" || !description.trim()) fail("description is required");
  if (!Array.isArray(globs) || globs.some((g) => typeof g !== "string" || !g)) {
    fail("globs must be a list of non-empty strings");
  }
  if (typeof alwaysApply !== "boolean") fail("alwaysApply must be true or false");
  if (typeof versions !== "object" || versions === null || Array.isArray(versions)) {
    fail('versions is required (a mapping such as { next: "15" })');
  }
  if (typeof updated !== "string" || !DATE.test(updated)) fail("updated is required (YYYY-MM-DD)");
  if (!Array.isArray(tags) || tags.length === 0 || tags.some((t) => typeof t !== "string")) {
    fail("tags must be a non-empty list");
  }
  const versionMap = Object.fromEntries(
    Object.entries(versions as Record<string, unknown>).map(([k, v]) => [k, String(v)]),
  );
  if (Object.keys(versionMap).length === 0 && !(tags as string[]).includes("general")) {
    fail("versions must name at least one version unless the rule is tagged 'general'");
  }
  if (record.source !== undefined && typeof record.source !== "string")
    fail("source must be a string");
  const body = (match[2] ?? "").trim();
  if (!body) fail("the rule body is empty");
  return {
    name,
    title: (title as string).trim(),
    description: (description as string).trim(),
    globs: globs as string[],
    alwaysApply: alwaysApply as boolean,
    versions: versionMap,
    updated: updated as string,
    tags: tags as string[],
    source: record.source as string | undefined,
    body,
  };
}
