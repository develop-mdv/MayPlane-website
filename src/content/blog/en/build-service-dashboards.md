---
title: "Build a custom service dashboard with AI"
description: "Use the documented Checkout API sample to bind queue depth, a threshold and a runbook to a service card."
date: "2026-12-16"
updated: "2026-12-16"
author: "MayPlane"
category: "Operations"
tags: ["dashboards", "service metrics"]
cover: "workspace-service-dashboard.webp"
---

## Check the version first

This walk-through follows the **current main branch** of MayPlane and its [service-card documentation](https://github.com/develop-mdv/MayPlane/blob/main/docs/services.md). The minimum stable scope is listed in the [v0.2.0 release notes](https://github.com/develop-mdv/MayPlane/releases/tag/v0.2.0). If your installed build doesn’t show the layout or metric controls below, don’t assume the release has this exact workflow.

## Give the card a real source

Discover your Docker or Compose service and link it to a project. For a test with no private data, use the repository’s [Checkout example](https://github.com/develop-mdv/MayPlane/blob/main/examples/service-card/checkout.json). The included [sample response](https://github.com/develop-mdv/MayPlane/blob/main/examples/service-card/metrics.json) supplies a queue depth. Serve that fixture from a checkout on the **demo service machine**:

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory examples/service-card
```

This serves sample files on loopback only. Point the example configuration at the local JSON path and bind the queue reading to `queue.waiting`. The built-in CPU metric `runtime:cpuCores` comes from a monitored runtime, not the sample JSON. Custom live metrics are documented for the panel host and SSH machines; connected computers support custom layouts, fields and sections, without the same live metric sources.

## Review a draft, then apply

Ask the service chat to draft a responsive layout with queue depth beside container CPU, a warning above 10 requests, and a runbook link. Explicitly ask the agent to leave the app and its runtime unchanged. Review source bindings, threshold, preview and destination before applying. The custom HTML/CSS renders without scripts or automatic network requests; the built-in status and log views remain usable. Do not attach real tokens or passwords to this task.

## Verify the result

Check that queue depth matches the sample response. Change only the test fixture to move it above the threshold and confirm the visual state changes after the next update. If the number doesn’t appear, verify the endpoint and bind path before revising the layout. Label sample data so readers don’t mistake it for production metrics.
