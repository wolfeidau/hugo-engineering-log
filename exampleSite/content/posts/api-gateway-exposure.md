+++
title       = "Avoid accidental exposure of authenticated API Gateway resources"
date        = 2023-11-12T11:00:00+11:00
description = "If you're using AWS_IAM auth on API Gateway, set the default authorizer for all resources — or one missed configuration silently exposes your whole API."
tags        = ["aws", "api-gateway", "security"]
categories  = ["security"]
+++

I've worked with Amazon API Gateway for years. One thing trips up
developers consistently: the auth model has a quiet, expensive default.

## The pitfall

API Gateway lets you set the authorizer **per resource**. The default,
when you don't set one, is `NONE` — i.e., the resource is publicly
accessible. So if you accidentally leave one route without an
authorizer, *that route is open to the internet* even when the rest of
your API requires auth.

This is especially easy to do with CDK / Terraform-managed gateways
where a refactor splits a stack and one resource loses its authorizer
reference.

## The fix

Set the **default authorizer at the API level**, not just per route.
Then any resource you forget to wire up falls back to the secure
default, not the open one.

```hcl
resource "aws_apigatewayv2_api" "this" {
  # …
  default_authorizer = aws_apigatewayv2_authorizer.iam.id
}
```

Even better: a CI guardrail that fails the build if any API resource
ends up with `AuthorizationType: NONE`. A 20-line script that walks
the synthesised CloudFormation will pay for itself the first time
someone refactors at 4pm on a Friday.

## Lessons

- Defaults matter. Defaults that fail-open are a liability.
- A check that runs on every PR beats a runbook nobody reads.
- "Set up sane defaults at the platform level" is a higher-leverage
  career move than fixing it once in your own stack.
