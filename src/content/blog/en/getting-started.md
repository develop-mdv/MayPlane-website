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

## Start with the known release

Use **v0.2.0**, the recommended starting point for new users. The system installer targets Ubuntu and Debian with systemd on amd64 or arm64. Git and a sudo-capable account are needed for the commands below; the installer sets up Node.js 24 and a systemd service. This installation is for one workspace owner.

```sh
git clone --branch v0.2.0 --depth 1 https://github.com/develop-mdv/MayPlane.git
cd MayPlane
bash scripts/install.sh --help
bash scripts/install.sh --mode local --plan
sudo bash scripts/install.sh
```

The plan is a useful check before making changes. When the installer asks how to expose the panel, choose **Local only** for a first test. Save the generated owner credentials privately; do not paste them into an issue, a chat or a screenshot.

## Open the panel without exposing it

On the machine running the panel, visit [127.0.0.1:8788](http://127.0.0.1:8788). If the panel is on a VPS and you want to open it from your laptop, run this on the laptop, replacing the example SSH destination:

```sh
ssh -N -L 8788:127.0.0.1:8788 admin@panel.example.com
```

Visit the same localhost address on the laptop. For everyday remote browser use, the [self-hosting guide](https://github.com/develop-mdv/MayPlane/blob/v0.2.0/docs/self-hosting.md) covers HTTPS by public IP or hostname and reverse proxies.

## Reach one working project chat

Confirm the panel host appears in **Servers**. In **Projects**, add a folder you own, then create a chat. Choose a CLI already installed and authenticated on that machine, or connect an account in **Settings → Agent accounts**. Start in a restrictive access mode when available. Ask the agent to read the project README and explain how to run its tests, without modifying files. Confirm the result refers to that actual project; this is a better first check than testing broad permissions.

## Know what changes on update

The documented one-command installer and system update path track **upstream main**, not a pinned release. Check the release notes and back up the database and panel key before updating. For development or a pinned source run, follow the [tagged README](https://github.com/develop-mdv/MayPlane/blob/v0.2.0/README.md#run-on-your-computer).
