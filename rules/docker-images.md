---
title: Docker images
description: Small pinned images, multi-stage builds, a non-root user and no secrets in layers.
globs: ["**/Dockerfile", "**/Dockerfile.*", "**/*.dockerfile"]
alwaysApply: false
versions: { docker: ">=24" }
updated: 2026-12-14
tags: [docker, devops]
---
- Pin the base image to a specific version, and use a slim variant.
- Use a multi-stage build so build tools do not ship in the final image.
- Copy dependency manifests first and install, then copy source, so the cache works.
- Run as a non-root user and set a read-only file system where you can.
- Never put secrets in `ENV`, `ARG` or `COPY`. Pass them at run time.
- Add a `.dockerignore` that excludes version control, local env files and build output.
