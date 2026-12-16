---
title: "Investigate a Docker Compose service failure with AI"
description: "Follow the Checkout API example from an HTTP 503 through logs to a read-only next step."
date: "2026-12-16"
updated: "2026-12-16"
author: "MayPlane"
category: "Operations"
tags: ["Docker Compose", "logs", "debugging"]
cover: "docker-logs.webp"
---

## Start from a symptom, not a restart

The MayPlane walkthrough uses a fictional **Orbit Store** project and a sample **Checkout API**. An HTTP 503 is the symptom. Resource charts help establish what was happening on that machine, but do not prove why the API failed. Pick the time window around the errors before reading logs.

## Inspect the right component

In **Services → Add service**, use discovery on the correct machine and select the existing Compose component. If the app exposes an HTTP health endpoint, configure a check at its address as seen on that machine. On the service card, open **Logs** and choose Checkout API rather than a neighboring component. In the demo, connection-pool timeouts occur near the 503s. That correlation suggests a line of investigation, not a confirmed root cause.

## Open the linked project chat

Connect the card to its project folder and create a chat from the service. In a sandboxed demo project, try this prompt:

> Summarize the events around the 503s. Separate what the log shows from what you infer. Suggest one read-only next check. Do not restart services, modify files, or change configuration.

The walkthrough shows an agent summarizing the timeout evidence and suggesting a read-only follow-up. Review the machine and command on any approval card; leave changes out of the first investigation.

## Decide what would confirm the hypothesis

Compare the times of the requests, pool timeouts and any dependency errors. Check whether a healthy request in the same window had the same timeout message. If the evidence is inconclusive, record what’s missing rather than treating the agent’s answer as a fix. Use [the original desktop demo](https://github.com/develop-mdv/MayPlane/blob/v0.2.0/docs/demo.md) to compare the screens with this sequence. All data in the example are samples.
