---
title: WordPress plugin PHP
description: Follow WordPress Coding Standards, sanitise input, escape output, check nonces and capabilities.
globs: ["**/*.php"]
alwaysApply: false
versions: { wordpress: "6", php: ">=7.4" }
updated: 2026-12-14
tags: [php, wordpress, security]
---
- Follow the WordPress Coding Standards: tabs, Yoda conditions and the documented spacing.
- Sanitise input as you read it, and escape output as late as possible with `esc_html`, `esc_attr` or `esc_url`.
- Check a nonce for every form and AJAX request, and check the user's capability for every action.
- Use `$wpdb->prepare` for any query that includes a variable.
- Prefix functions, classes, options and hooks to avoid collisions, and load text with a text domain.
- Do not call `wp_ajax_nopriv_` hooks unless the action is safe for logged-out visitors.
