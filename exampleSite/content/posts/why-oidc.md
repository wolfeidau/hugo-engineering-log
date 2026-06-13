+++
title       = "Why OIDC?"
date        = 2025-11-16T08:30:00+11:00
description = "Long-lived machine credentials in CI are a foot-gun. OIDC mints short-lived tokens scoped to a specific pipeline, job and repo — no static secrets to rotate or leak."
tags        = ["oidc", "auth", "security", "ci"]
categories  = ["security"]
+++

Over the last few years there has been a slow push away from machine
identity for CI agents, and toward targeted, least-privileged
authentication. OIDC (OpenID Connect) is the bridge — your CI provider
acts as an identity provider, minting tokens that include claims about
the owner, pipeline, workflow and job that just ran.

The cloud (AWS, Azure, GCP) trusts those tokens, scoped to a specific
trust policy. No static credentials, no shared secrets, no nightly
rotation cron.

## What's in an OIDC token

The claims that matter — the things your trust policy actually keys on:

- `iss` — who minted the token (GitHub Actions, GitLab, Buildkite…)
- `sub` — the subject. Usually some `repo:org/project:ref:branch`
  shape.
- `aud` — who the token is for (your cloud).
- `job_workflow_ref` — the *exact* workflow file that ran (GitHub).
- Custom claims like `environment`, `branch`, `event_name` —
  invaluable for tight scoping.

## A concrete shape — GitHub → AWS

1. Configure GitHub as an OIDC provider in AWS IAM.
2. Create an IAM role with a trust policy that *only* trusts tokens with
   matching `sub` and `aud` claims.
3. In your workflow, request a token, exchange it for short-lived AWS
   credentials via STS.

No `AWS_ACCESS_KEY_ID` in repository secrets. Ever.

## Common pitfalls

- **Wildcards in trust policies.** `repo:my-org/*` is a footgun.
  Scope to a specific repository and ref.
- **Forgetting the audience.** Different cloud providers want different
  `aud` claims; mismatch silently fails.
- **Stale provider thumbprints.** GitHub rotated theirs in 2023 — pin
  the issuer, not the cert, where possible.
- **Token lifetime drift.** Most STS exchanges give you an hour. If your
  job runs longer than that, don't re-use the AWS credentials past the
  expiry — re-exchange.

## What you get back

- No long-lived secrets to leak.
- Per-job audit trail in CloudTrail — `sub` tells you which workflow
  ran which call.
- An obvious blast radius. If a workflow gets compromised, the role's
  scope contains it.

OIDC isn't a fashion. It's the new normal for any CI that touches a
cloud account. The blast-radius math alone makes it worth the afternoon
it takes to set up.
