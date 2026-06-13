# Engineering Log

A shell-inspired engineering blog theme. Dense, dated journal index on the
home page; book-like reading view for posts; quiet About / Now / Uses
support pages. Light & dark mode with a runtime toggle. No build step, no
JS framework: just templates, CSS variables and a tiny vanilla theme
switcher.

Designed for engineers who write long-form pieces and like to break them
up with bullet points.

## Quick start

The theme ships with an `exampleSite/` containing sample posts and About /
Now / Uses pages.

```bash
# from inside this folder (hugo-engineering-log/)
cd exampleSite
hugo server --themesDir ../..
# → http://localhost:1313
```

The `--themesDir ../..` flag tells Hugo to look for themes one directory
up, where this theme folder sits.

## Using the theme in your own site

```bash
# from the root of your Hugo site
mkdir -p themes
# drop this folder in (rename it however you like)
cp -r path/to/hugo-engineering-log themes/
```

Then in your site's `hugo.toml`:

```toml
theme = "hugo-engineering-log"
```

(If you renamed the folder when copying, use that name instead.)

Copy the `[params]` block out of `exampleSite/hugo.toml` into your own
config and edit to taste.

## What's in the box

- `layouts/index.html` - the **System Journal** home: dense dated log,
  mono date gutter, serif titles, mono tags.
- `layouts/_default/single.html` - book-like post reading view: serif body
  at a generous measure, mono metadata, red reading-progress bar at the
  top.
- `layouts/page/single.html` - quieter layout for standalone pages (About,
  Now, Uses). About uses a content-pane + identity-sidebar grid.
- `layouts/_default/list.html` - section / tag / category listings.
- `static/css/styles.css` - all design tokens as CSS variables. Light and
  dark palettes; swap by setting `data-theme` on `<html>`.
- `static/js/theme.js` - runtime theme toggle, persisted in `localStorage`.
  No deps.

## Configuration

Most of the chrome reads from `hugo.toml` params. See
`exampleSite/hugo.toml` for the full surface. Short version:

```toml
[params]
  description = "Cloud, IoT and engineering practice."
  author      = "Mark Wolfe"
  role        = "Principal Engineer"
  focus       = "cloud · iot · platform"
  location    = "Melbourne, Australia"
  since       = "2008"
  license     = "MIT"
  sourceURL   = "https://github.com/wolfeidau/hugo-engineering-log"

  # navigation row in the masthead
  [[params.nav]]
    name = "archive"
    url  = "/posts/"
  [[params.nav]]
    name = "tags"
    url  = "/tags/"
  # …about, now, uses…

  # social / contact links (rendered on the About page sidebar)
  [[params.links]]
    label = "github"
    value = "github.com/wolfeidau"
    href  = "https://github.com/wolfeidau"
```

### Per-page front matter

```toml
+++
title       = "Why OIDC?"
date        = 2025-11-16T09:00:00+11:00
description = "Short summary that surfaces in the journal list."
tags        = ["oidc", "auth", "security", "ci"]
+++
```

`description` is what shows up under the title in the journal index. If
you leave it off the theme falls back to `.Summary`.

## Theme Toggle

The masthead carries a small light/dark theme switcher in the top-right
that's also available via keyboard shortcut:

- `t` - cycle theme (light ↔ dark)

The choice persists to `localStorage` under `wb-theme`. The inline boot
script in `head.html` applies it before paint so there's no FOUC.

## Authorship

Created and maintained by Mark Wolfe. AI tools, including Codex and Claude,
were used during development for code generation, review, and documentation
support.

## Browser support

Modern evergreen browsers. Uses OKLCH colour space (Chrome 111+, Safari
15.4+, Firefox 113+). If you need broader support, swap the `oklch(…)`
values in `styles.css` for sRGB equivalents.

## License

MIT. See `LICENSE`.
