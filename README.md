# Awesome Agent Rules [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> Curated, versioned coding rules you add to any project with one command, in the native format of every agent your team uses.

Awesome Cursor rules, AGENTS.md and Copilot instructions from one source. Write a rule once and export it as a Cursor rule, a marked section in AGENTS.md, a Claude Code import, a GitHub Copilot instruction file and a GEMINI.md section. Free to use under CC0 1.0.

```bash
# see what would be written (dry run is the default)
npx awesome-agent-rules add nextjs-app-router --to cursor,agents,claude,copilot

# write it
npx awesome-agent-rules add nextjs-app-router --to cursor,agents,claude,copilot --write

# take it out again, removing only what was generated
npx awesome-agent-rules remove nextjs-app-router --to cursor,agents,claude,copilot --write
```

| Agent                          | File written                                  | Notes                                                                              |
| ------------------------------ | --------------------------------------------- | ---------------------------------------------------------------------------------- |
| Cursor                         | `.cursor/rules/<rule>.mdc`                    | `description`, `globs`, `alwaysApply`                                              |
| Any agent that reads AGENTS.md | `AGENTS.md`                                   | one section between `<!-- aar:start NAME -->` and `<!-- aar:end NAME -->`          |
| Claude Code                    | `CLAUDE.md`                                   | a single `@AGENTS.md` import line, added once; `--to claude` also writes AGENTS.md |
| GitHub Copilot                 | `.github/instructions/<rule>.instructions.md` | `applyTo` is built from the rule's globs                                           |
| Gemini CLI                     | `GEMINI.md`                                   | one marked section per rule                                                        |

Adding a rule again changes nothing. Text you wrote outside the markers is never touched, and Windows line endings are kept.

Each rule lists the versions it was written for and the date it was last checked. A rule not updated for 12 months is marked **stale**.

**30 rules.**

## Contents

- [General](#general)
- [Security](#security)
- [Git](#git)
- [Documentation](#documentation)
- [Testing](#testing)
- [TypeScript](#typescript)
- [React](#react)
- [Next.js](#nextjs)
- [Node.js](#nodejs)
- [Python](#python)
- [Go](#go)
- [Rust](#rust)
- [PHP](#php)
- [API](#api)
- [SQL](#sql)
- [Docker](#docker)
- [CI](#ci)
- [CSS](#css)
- [Accessibility](#accessibility)
- [AI](#ai)
- [For coding agents](#for-coding-agents)
- [Docs](#docs)
- [Write a rule](#write-a-rule)
- [What this is not](#what-this-is-not)

## General

| Rule                                                        | What it does                                                                                   | Versions | Updated    |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------- | ---------- |
| [`general-code-quality`](rules/general-code-quality.md)     | Small functions, clear names, no dead code, and changes that stay inside the task.             | any      | 2026-12-14 |
| [`general-error-handling`](rules/general-error-handling.md) | Fail loudly with useful messages, handle errors where you can act on them, never swallow them. | any      | 2026-12-14 |

## Security

| Rule                                          | What it does                                                                                 | Versions | Updated    |
| --------------------------------------------- | -------------------------------------------------------------------------------------------- | -------- | ---------- |
| [`security-basics`](rules/security-basics.md) | Never trust input, keep secrets out of code, and use well-known libraries for security work. | any      | 2026-12-14 |

## Git

| Rule                                                  | What it does                                                                           | Versions | Updated    |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------- | -------- | ---------- |
| [`git-commit-messages`](rules/git-commit-messages.md) | Short imperative subject, a body that explains why, and one logical change per commit. | any      | 2026-12-14 |

## Documentation

| Rule                                              | What it does                                                                     | Versions | Updated    |
| ------------------------------------------------- | -------------------------------------------------------------------------------- | -------- | ---------- |
| [`comments-and-docs`](rules/comments-and-docs.md) | Comment the why, keep docs next to the code, and update them in the same change. | any      | 2026-12-14 |

## Testing

| Rule                                                  | What it does                                                                                           | Versions          | Updated    |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------- | ---------- |
| [`playwright-e2e`](rules/playwright-e2e.md)           | Stable locators, isolated tests and no fixed sleeps.                                                   | playwright >=1.40 | 2026-12-14 |
| [`testing-habits`](rules/testing-habits.md)           | Test behaviour not implementation, keep tests fast and independent, and add a test with every bug fix. | any               | 2026-12-14 |
| [`unit-test-structure`](rules/unit-test-structure.md) | Arrange, act, assert in small tests with one reason to fail and clear names.                           | any               | 2026-12-14 |

## TypeScript

| Rule                                              | What it does                                                                                     | Versions       | Updated    |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------- | ---------- |
| [`typescript-async`](rules/typescript-async.md)   | Await every promise, run independent work in parallel, and handle rejections once at a boundary. | typescript >=5 | 2026-12-14 |
| [`typescript-strict`](rules/typescript-strict.md) | Use strict compiler options and precise types; no any, no non-null assertions to silence errors. | typescript >=5 | 2026-12-14 |

## React

| Rule                                            | What it does                                                                                          | Versions | Updated    |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------- | -------- | ---------- |
| [`react-components`](rules/react-components.md) | Small function components, derived state instead of copied state, and stable keys.                    | react 19 | 2026-12-14 |
| [`react-hooks`](rules/react-hooks.md)           | Follow the rules of hooks, keep effects for syncing with outside systems, and list real dependencies. | react 19 | 2026-12-14 |

## Next.js

| Rule                                                      | What it does                                                                             | Versions          | Updated    |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ----------------- | ---------- |
| [`nextjs-app-router`](rules/nextjs-app-router.md)         | Server components first, typed route params, no client fetch for initial data.           | next 15, react 19 | 2026-12-14 |
| [`nextjs-server-actions`](rules/nextjs-server-actions.md) | Validate and authorise every server action and route handler as if it were a public API. | next 15           | 2026-12-14 |

## Node.js

| Rule                                                  | What it does                                                                                     | Versions | Updated    |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------- | ---------- |
| [`node-service-basics`](rules/node-service-basics.md) | Read config once, handle shutdown signals, log as structured data, and keep the event loop free. | node 22  | 2026-12-14 |

## Python

| Rule                                                          | What it does                                                                                     | Versions                    | Updated    |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------- | ---------- |
| [`django-models-and-views`](rules/django-models-and-views.md) | Fat models and thin views, queries that avoid N+1, and migrations that are safe to deploy.       | django 5                    | 2026-12-14 |
| [`fastapi-endpoints`](rules/fastapi-endpoints.md)             | Typed request and response models, dependencies for shared logic, and async only where it helps. | fastapi >=0.100, pydantic 2 | 2026-12-14 |
| [`python-style`](rules/python-style.md)                       | Readable, idiomatic Python following PEP 8, with explicit imports and context managers.          | python 3.12                 | 2026-12-14 |
| [`python-typing`](rules/python-typing.md)                     | Annotate public functions, use modern built-in generics, and run a type checker in CI.           | python 3.12                 | 2026-12-14 |

## Go

| Rule                                        | What it does                                                                      | Versions  | Updated    |
| ------------------------------------------- | --------------------------------------------------------------------------------- | --------- | ---------- |
| [`go-conventions`](rules/go-conventions.md) | Handle every error, accept interfaces and return structs, and pass context first. | go >=1.22 | 2026-12-14 |

## Rust

| Rule                                            | What it does                                                                                       | Versions          | Updated    |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------- | ---------- |
| [`rust-conventions`](rules/rust-conventions.md) | Use Result and the question mark, borrow before cloning, and keep unsafe code rare and documented. | rust edition 2021 | 2026-12-14 |

## PHP

| Rule                                                    | What it does                                                                                     | Versions               | Updated    |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------- | ---------- |
| [`wordpress-plugin-php`](rules/wordpress-plugin-php.md) | Follow WordPress Coding Standards, sanitise input, escape output, check nonces and capabilities. | wordpress 6, php >=7.4 | 2026-12-14 |

## API

| Rule                                          | What it does                                                                                   | Versions | Updated    |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------- | ---------- |
| [`rest-api-design`](rules/rest-api-design.md) | Predictable resources, correct status codes, consistent errors, and pagination from the start. | http 1.1 | 2026-12-14 |

## SQL

| Rule                                                  | What it does                                                                              | Versions        | Updated    |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------- | --------------- | ---------- |
| [`postgres-migrations`](rules/postgres-migrations.md) | Make schema changes that can run on a live database without long locks.                   | postgresql >=14 | 2026-12-14 |
| [`sql-queries`](rules/sql-queries.md)                 | Explicit columns, parameters not string joins, and an index for every filter you rely on. | any             | 2026-12-14 |

## Docker

| Rule                                      | What it does                                                                       | Versions    | Updated    |
| ----------------------------------------- | ---------------------------------------------------------------------------------- | ----------- | ---------- |
| [`docker-images`](rules/docker-images.md) | Small pinned images, multi-stage builds, a non-root user and no secrets in layers. | docker >=24 | 2026-12-14 |

## CI

| Rule                                        | What it does                                                                              | Versions         | Updated    |
| ------------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------- | ---------- |
| [`github-actions`](rules/github-actions.md) | Least-privilege tokens, pinned actions, caching and no untrusted input in shell commands. | github-actions 2 | 2026-12-14 |

## CSS

| Rule                                    | What it does                                                                                        | Versions      | Updated    |
| --------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------- | ---------- |
| [`tailwind-css`](rules/tailwind-css.md) | Compose utilities in components, avoid arbitrary values, and use design tokens for repeated values. | tailwindcss 4 | 2026-12-14 |

## Accessibility

| Rule                                          | What it does                                                                                         | Versions | Updated    |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------- | ---------- |
| [`accessible-html`](rules/accessible-html.md) | Use real elements, label every control, keep keyboard focus visible and do not rely on colour alone. | wcag 2.2 | 2026-12-14 |

## AI

| Rule                                      | What it does                                                                          | Versions | Updated    |
| ----------------------------------------- | ------------------------------------------------------------------------------------- | -------- | ---------- |
| [`llm-api-calls`](rules/llm-api-calls.md) | Timeouts, retries with limits, validated structured output and no secrets in prompts. | any      | 2026-12-14 |

## For coding agents

```
Project rules come from awesome-agent-rules; edit rules/<name>.md upstream, not the generated files.
Add a rule: npx awesome-agent-rules add <rule> --to cursor,agents,claude,copilot
Sections between <!-- aar:start NAME --> and <!-- aar:end NAME --> in AGENTS.md are generated.
```

## Docs

- [Use Cursor rules in Claude Code](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/cursor-rules-in-claude-code.md) - Share rules between Cursor and Claude Code.
- [Convert .mdc rules to AGENTS.md](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/convert-mdc-to-agents-md.md) - Move a Cursor rule into AGENTS.md by hand or with one command.
- [AGENTS.md, CLAUDE.md and .cursor/rules](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/which-file-does-each-agent-read.md) - Which file each agent reads.
- [Scope Copilot instructions with applyTo](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/copilot-applyto.md) - Apply instructions to some files only.
- [Migrate .cursorrules to .cursor/rules](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/migrate-cursorrules.md) - Split the old single file into .mdc rules.
- [Compared with awesome-cursorrules](https://github.com/NHTanvir/awesome-agent-rules/blob/main/docs/vs-awesome-cursorrules.md) - An honest comparison.

## Write a rule

Add `rules/<name>.md`:

```markdown
---
title: Next.js App Router
description: Server components first, typed route params, no client fetch for initial data.
globs: ["app/**/*.tsx", "app/**/*.ts"]
alwaysApply: false
versions: { next: "15", react: "19" }
updated: 2026-12-14
tags: [nextjs, react]
---
- Default to Server Components; add "use client" only for state, effects or browser APIs.
```

`title`, `description`, `versions`, `updated` and `tags` are required. The first tag is the README category. `versions` may be empty only for rules tagged `general`. Then run:

```bash
npm run build
node lib/cli.js lint        # schema, duplicates (similarity 0.8 or more fail), stale rules
node lib/cli.js readme      # regenerate this README
```

See [contributing.md](contributing.md).

## What this is not

Not hundreds of rules (30 reviewed ones), not skills or subagent formats, not an LLM rule generator, not a website, and no sponsor slots. Windsurf, Cline and other formats come later.
