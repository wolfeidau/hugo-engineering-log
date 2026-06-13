+++
title       = "What you should consider when storing datasets in S3"
date        = 2024-04-11T17:00:00+10:00
description = "A little structure now saves the next person — or future-you — from doing the archaeology later."
tags        = ["aws", "s3", "data-eng"]
categories  = ["cloud"]
+++

Far too often I've seen datasets dumped into one massive S3 bucket and
left for someone else to tidy up later. With a little structure — and
empathy for future-you — we can do better.

## Decide *what* before *where*

Before you pick a key layout, answer:

- Is the dataset **append-only** or do records get updated?
- What's the **natural unit of work** for a consumer — an hour, a day, a
  partition by tenant?
- What's the **retention shape** — keep forever, drop after 90 days,
  archive to Glacier after 30?

The path layout is a downstream consequence of those answers.

## Partitioning, briefly

Hive-style paths win because every analytics tool already speaks them:

```
s3://my-bucket/dataset=events/year=2025/month=11/day=16/hour=09/
```

Two non-obvious choices:

- **Use ingestion time, not event time** unless you genuinely need
  bitemporal queries. Event-time partitioning gets expensive when
  late-arriving data forces partition rewrites.
- **Keep the partition cardinality low.** Avoid one-partition-per-tenant
  unless you have *very* few tenants — Athena will thank you.

## Small files are the enemy

A million 4KB objects is a perfectly fine way to make every analytics
engine cry. Either:

- Batch on the write side so each object is at least a few MB, or
- Run a compaction job nightly that re-coalesces yesterday's partitions
  into reasonable-sized Parquet files.

## Other things future-you will thank present-you for

- A `manifest.json` at the top of the bucket that names the dataset,
  its schema version, and where the schema lives.
- Object-level metadata for `source`, `schema-version`, and a
  `generated-by` tag.
- A clear lifecycle policy — Glacier after 30 days, deep archive after a
  year. Configure once, never think about it again.
