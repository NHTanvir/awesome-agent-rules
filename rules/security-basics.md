---
title: Security basics
description: Never trust input, keep secrets out of code, and use well-known libraries for security work.
alwaysApply: true
versions: {}
updated: 2026-12-14
tags: [security, general]
---
- Treat all external input as hostile: user input, files, headers, environment values and model output.
- Use parameterised queries and the framework's escaping. Never build SQL, shell commands or HTML by joining strings.
- Keep secrets in environment variables or a secret store. Never put them in code, logs, tests or examples.
- Use maintained libraries for hashing, encryption and tokens. Do not write your own.
- Check authorisation on the server for every request, not only in the user interface.
- Give code and services the least access they need.
