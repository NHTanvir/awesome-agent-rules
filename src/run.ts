import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { applyOp, type Change, removeOp } from "./apply.js";
import { exportRule, TARGETS, type Target } from "./exporters/index.js";
import { renderReadme } from "./readme.js";
import { countRules, lintRules, loadRules } from "./rules.js";
import { RuleError } from "./schema.js";

export const PACKAGE_ROOT = fileURLToPath(new URL("..", import.meta.url));

export interface Io {
  out: (text: string) => void;
  err: (text: string) => void;
  cwd: string;
  root: string;
  now: Date;
}

export const defaultIo = (): Io => ({
  out: (text) => process.stdout.write(`${text}\n`),
  err: (text) => process.stderr.write(`${text}\n`),
  cwd: process.cwd(),
  root: PACKAGE_ROOT,
  now: new Date(),
});

const USAGE = `awesome-agent-rules <command> [options]

Commands:
  list                         list the rules
  show <rule>                  print a rule
  add <rule...> --to <targets> export rules into this project
  remove <rule...> --to <t>    remove only what was generated
  lint                         check the rules (schema, duplicates, stale)
  readme [--check]             regenerate README.md from the rules

Options:
  --to cursor,agents,claude,copilot,gemini   (claude also writes AGENTS.md)
  --write                      apply changes (add and remove print a dry run by default)
  --rules <dir>                use another rules folder
  --dir <dir>                  project folder to write into (default: current)`;

function report(io: Io, changes: Change[], doWrite: boolean): void {
  for (const change of changes) {
    io.out(
      `${doWrite ? "" : "would "}${change.action.padEnd(9)} ${change.path}${change.note ? `  (${change.note})` : ""}`,
    );
  }
  if (!doWrite) io.out("Dry run: nothing was written. Add --write to apply.");
}

function parseTargets(value: string | undefined): Target[] | string {
  if (!value) return "--to is required (cursor, agents, claude, copilot, gemini)";
  const list = value.split(",").map((t) => t.trim()) as Target[];
  const bad = list.filter((t) => !TARGETS.includes(t));
  if (bad.length) return `unknown target: ${bad.join(", ")}`;
  if (list.includes("claude") && !list.includes("agents")) list.push("agents");
  return list;
}

export function run(argv: string[], io: Io = defaultIo()): number {
  let parsed: ReturnType<typeof parseArgs>;
  try {
    parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        to: { type: "string" },
        write: { type: "boolean", default: false },
        check: { type: "boolean", default: false },
        rules: { type: "string" },
        dir: { type: "string" },
        help: { type: "boolean", short: "h", default: false },
      },
    });
  } catch (error) {
    io.err((error as Error).message);
    return 2;
  }
  const [command, ...names] = parsed.positionals;
  const { values } = parsed;
  if (!command || values.help) {
    io.out(USAGE);
    return command || values.help ? 0 : 2;
  }
  const rulesDir = typeof values.rules === "string" ? values.rules : join(io.root, "rules");
  const projectDir = typeof values.dir === "string" ? values.dir : io.cwd;
  try {
    if (command === "lint") {
      const problems = lintRules(rulesDir, io.now);
      for (const problem of problems) io.out(problem.message);
      io.out(`${countRules(rulesDir)} rules checked, ${problems.length} problems`);
      return problems.length ? 1 : 0;
    }
    const rules = loadRules(rulesDir);
    if (command === "list") {
      for (const rule of rules) io.out(`${rule.name.padEnd(30)} ${rule.description}`);
      return 0;
    }
    if (command === "readme") {
      const text = renderReadme(rules, io.root, io.now);
      const path = join(io.root, "README.md");
      if (values.check) {
        const same = existsSync(path) && readFileSync(path, "utf8") === text;
        if (!same) io.out("out of date: README.md");
        return same ? 0 : 1;
      }
      writeFileSync(path, text);
      io.out(`wrote README.md with ${rules.length} rules`);
      return 0;
    }
    const picked = names.map((name) => {
      const rule = rules.find((r) => r.name === name);
      if (!rule) throw new RuleError(`unknown rule '${name}'`);
      return rule;
    });
    if (command === "show") {
      if (picked.length !== 1) throw new RuleError("show needs exactly one rule name");
      const [rule] = picked;
      io.out(`# ${rule?.title}\n${rule?.description}\n\n${rule?.body}`);
      return 0;
    }
    if (command === "add" || command === "remove") {
      if (picked.length === 0) throw new RuleError(`${command} needs at least one rule name`);
      const targets = parseTargets(values.to as string | undefined);
      if (typeof targets === "string") {
        io.err(targets);
        return 2;
      }
      const doWrite = values.write === true;
      const changes = picked.flatMap((rule) =>
        exportRule(rule, targets).map((op) =>
          command === "add" ? applyOp(op, projectDir, doWrite) : removeOp(op, projectDir, doWrite),
        ),
      );
      report(io, changes, doWrite);
      return 0;
    }
    io.err(`unknown command '${command}'\n${USAGE}`);
    return 2;
  } catch (error) {
    io.err(`error: ${(error as Error).message}`);
    return 1;
  }
}
