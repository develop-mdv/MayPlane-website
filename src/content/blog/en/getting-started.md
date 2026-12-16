---
title: "Getting started with MayPlane"
description: "Install the stable release, sign in and open your first project chat."
date: "2026-12-16"
updated: "2026-12-16"
author: "MayPlane"
category: "Getting started"
tags: ["installation", "self-hosting"]
cover: "server-overview.webp"
---

## Install the latest stable release

On Ubuntu or Debian with systemd (amd64 or arm64), use the [one-command installer](../../docs/#install) with `curl` and `sudo`. For your first test, choose **Local only**. Save the generated owner credentials privately; do not paste them into an issue, a chat or a screenshot.

## Open the panel without exposing it

On the machine running the panel, visit [127.0.0.1:8788](http://127.0.0.1:8788). If the panel is on a VPS and you want to open it from your laptop, run this on the laptop, replacing the example SSH destination:

```sh
ssh -N -L 8788:127.0.0.1:8788 admin@panel.example.com
```

Visit the same localhost address on the laptop. For everyday remote browser use, the [self-hosting guide](https://github.com/develop-mdv/MayPlane/blob/main/docs/self-hosting.md) covers HTTPS by public IP or hostname and reverse proxies.

## Reach one working project chat

Confirm the panel host appears in **Servers**. In **Projects**, add a folder you own, then create a chat. Choose a CLI already installed and authenticated on that machine, or connect an account in **Settings → Agent accounts**. Start in a restrictive access mode when available. Ask the agent to read the project README and explain how to run its tests, without modifying files. Confirm the result refers to that actual project; this is a better first check than testing broad permissions.

## Know what changes on update

The new installer follows the saved release selection when updating. Older installs without a saved selection still follow `main`. Before changing channels or updating, back up the database and panel key and read the [current self-hosting guide](https://github.com/develop-mdv/MayPlane/blob/main/docs/self-hosting.md).
