+++
title       = "Why Connect RPC is a great choice for building APIs"
date        = 2025-12-02T14:10:00+11:00
description = "A pragmatic bridge between gRPC and HTTP/1.1 — you keep multiplexing and binary framing, your clients keep working."
tags        = ["grpc", "apis", "security", "auth"]
categories  = ["software-development"]
+++

[Connect RPC](https://connectrpc.com/) is a suite of libraries that lets
you build HTTP-based APIs which are gRPC-compatible. It bridges between
gRPC and HTTP/1.1, letting you take advantage of HTTP/2's multiplexing
and binary framing while still serving plain HTTP/1.1 clients.

For teams who want the *shape* of gRPC — strict schemas, generated
clients, streaming — without forcing every consumer onto HTTP/2, Connect
hits a useful sweet spot.

## What you actually get

- **Schemas first.** Same `.proto` files, same generated types.
- **Three transports.** gRPC, gRPC-Web, and a plain JSON-over-HTTP
  variant — pick per client.
- **Streaming over HTTP/1.1.** Long-poll style, no HTTP/2 required.
- **Auth interceptors that compose** with the rest of your HTTP stack.

## Where I'd reach for it

- Internal services where you want gRPC ergonomics but a browser also
  needs to call them.
- Public APIs where partner integrations are diverse — some on Node 18,
  some on Java 8, some on a satellite link.
- Anywhere your reverse proxy doesn't fully love gRPC (still a real
  problem in 2025).

## Where I wouldn't

- Pure service-to-service traffic in a controlled mesh, where full gRPC
  + Envoy is already paying its way.
- Anywhere you can't justify the codegen step in your build.

Connect isn't magic. But it removes one of the most boring barriers to
adopting RPC properly — *will my caller's stack cope?* — and that alone
is worth the look.
