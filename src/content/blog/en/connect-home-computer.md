---
title: "Connect your home computer to MayPlane"
description: "Pair a Windows, macOS or Linux computer without forwarding a port at home."
date: "2026-12-16"
updated: "2026-12-16"
author: "MayPlane"
category: "Machines"
tags: ["connector", "homelab"]
cover: "machines.webp"
---

## Pick the outbound connector

A computer behind a home router can initiate an outbound connection to your MayPlane panel. Windows, macOS and Linux are supported connector targets; that does not make them all targets for the Ubuntu/Debian system installer. A public panel should have a trusted HTTPS certificate so a connector can use WSS. For a local panel and a computer on the same LAN, the panel can generate a TLS pairing endpoint on port 8790.

## Pair it from the computer that will run your agent

1. Sign in to your panel and open **Servers → Connect a computer**.
2. Select the home computer’s operating system. Copy the generated command and run it **on that computer**, not on the panel host. Use the command from your own panel; its one-time code expires in five minutes.
3. Return to **Servers** and confirm the paired machine is online. If pairing fails, generate a fresh code and check connectivity and the certificate before changing firewall settings.
4. Add an existing project folder on that machine and try a read-only task with a CLI account available to that operating-system user.

## Check what “online” means for your workflow

If the computer sleeps or disconnects, plan on its work being unavailable until it reconnects. A lost connection can stop connector-started processes; it cannot undo files already written. Don’t expose the panel merely to work around an expired pairing code. If you stop using the computer, revoke its connection from the panel.

See the [tagged install guide](https://github.com/develop-mdv/MayPlane/blob/v0.2.0/docs/self-hosting.md#connect-another-machine) for both pairing and regular SSH connections, and the [architecture notes](https://github.com/develop-mdv/MayPlane/blob/v0.2.0/docs/architecture.md) for permissions and connector limits.
