---
title: Rust conventions
description: Use Result and the question mark, borrow before cloning, and keep unsafe code rare and documented.
globs: ["**/*.rs"]
alwaysApply: false
versions: { rust: "edition 2021" }
updated: 2026-12-14
tags: [rust, backend]
---
- Return `Result` and use `?`. Do not use `unwrap` or `expect` in library code; reserve them for cases that cannot fail, with a reason.
- Borrow instead of cloning. Clone only when ownership is truly needed.
- Define error types with a derive helper and keep their messages useful.
- Mark any `unsafe` block with a comment on why it is sound.
- Run `cargo fmt` and `cargo clippy` and treat warnings as errors in CI.
- Prefer iterators over index loops, and slices over `Vec` in parameters.
