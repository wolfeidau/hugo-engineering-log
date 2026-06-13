+++
title       = "Using a Monorepo to publish Lean Go Packages with Workspaces"
date        = 2023-12-28T19:00:00+11:00
description = "Workspaces let me ship lean, focused packages out of one repo without dragging half the dependency graph along for the ride."
tags        = ["golang", "monorepo", "dev-tools"]
categories  = ["software-development"]
+++

Third-party packages that drag in half the world are a constant source of
vulnerability noise. Go workspaces let me ship lean, focused packages out
of one repo without the dependency bloat.

This is especially a problem with two common shapes:

- HTTP adaptor packages that ship integrations for every server library
  (Gin, Echo, Fiber, Chi…) in one go-module.
- Packages that use docker-based testcontainers — *test* deps that leak
  into the consumer's graph.

## The pattern

One repo, one `go.work` at the root, one Go module *per published
unit*:

```
my-monorepo/
├─ go.work
├─ http-gin/      ← module: example.com/http/gin
├─ http-echo/     ← module: example.com/http/echo
├─ http-fiber/    ← module: example.com/http/fiber
└─ testing/       ← module: example.com/testing
```

Each module is published independently. A consumer who needs the Gin
adaptor pulls *only* the Gin module — Echo and Fiber don't follow.

## What it gets you

- **Tiny per-consumer dependency graphs.** Critical for keeping
  `dependabot` and SCA tools quiet.
- **Independent versioning** — break Gin without forcing an Echo bump.
- **One CI matrix, many published artefacts.** Run every module's tests
  on every PR; release them on independent tags.

## Watch out for

- Don't share *test* code between modules through a third module that
  the public ones depend on — you'll re-introduce the bloat you were
  avoiding.
- Tag scheme matters. `http/gin/v1.2.0` is the canonical pattern; pick
  it on day one.
- Don't reach for workspaces if you have *one* publishable module.
  They're the right tool for a bouquet, not a single rose.
