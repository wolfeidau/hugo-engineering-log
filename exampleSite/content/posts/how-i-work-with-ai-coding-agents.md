+++
title       = "How I Work with AI Coding Agents"
date        = 2025-12-07T09:42:00+11:00
description = "Going from working alone to working with an AI agent has reshaped how I scope tasks, review code, and decide what humans still own."
tags        = ["ai-agents", "llms", "collaboration", "dev-tools"]
categories  = ["software-development"]
+++

For anyone who has been following AI and software development, things are
changing rapidly — and that includes how we build software. Over the last
few months I've gone from working alone to working *with* an AI agent.
Claude, Codex, Gemini CLI — the specifics matter less than the shift in
posture.

It is both exciting and uncomfortable. The agent doesn't tire, doesn't get
defensive, and will cheerfully rewrite a file in the wrong direction at
3am. The skill, increasingly, is *delegating well* — choosing tasks that
suit it, scoping them precisely, and noticing early when it has wandered.

## What I delegate happily

- Mechanical refactors with a clear before/after.
- First-draft tests, where I'll review every assertion anyway.
- Wading through unfamiliar SDKs to find the right call.
- Generating fixtures and seed data at scale.

These tasks share a shape: the **acceptance criteria fit on a sticky
note**, the cost of being wrong is bounded by a re-run, and verification
is mostly mechanical.

## What I still own

Anything load-bearing on judgement. Architecture trade-offs, security
boundaries, the decision to delete a thing. Agents are astonishingly
fluent and astonishingly happy to be confidently wrong — the cost of a
bad architectural choice compounds far past the moment you accept the
diff.

> A senior engineer's value used to be in *typing the right thing*.
> Increasingly it's in *recognising the wrong thing* fast.

## A working pattern

For non-trivial tasks I've ended up with something like:

1. **Spec** — write a one-paragraph spec by hand. Names, inputs, the one
   tricky case.
2. **Plan** — ask the agent to enumerate steps before touching files.
3. **Execute** — let it run, but **read every diff**.
4. **Test** — write the assertions myself; let the agent fill in setup.
5. **Land** — take the merge button back. Final review is human.

This isn't novel. It's just the same review discipline I'd apply to a
junior engineer — only the latency is in milliseconds.

## Where it falls down

- Anything cross-cutting (e.g. introducing a new dependency, migrating a
  build system) without context the agent doesn't have.
- Production debugging where the answer is "have you tried turning it off
  and on again" — agents pattern-match to elaborate solutions when the
  real fix is mundane.
- Long-form judgement calls — *should we even build this?* Not its
  problem.

## What I'm trying next

Spending more time on **agent harness** rather than agent prompting:
better repo conventions, machine-readable contracts, scripts the agent
can run unattended. Most of the gains I've seen in the last six months
have come from making my own codebase easier to operate, not from a
smarter model.
