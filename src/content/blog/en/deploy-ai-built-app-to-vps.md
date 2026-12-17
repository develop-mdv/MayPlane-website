---
date: "2026-12-17"
updated: "2026-12-17"
author: "MayPlane"
cover: "docker-logs.webp"
title: "Deploy an app built with AI to your own VPS"
description: "Ship an app built with Codex or Claude Code: choose static hosting or a VPS, publish it with Docker Compose, and check its first live response and logs."
category: "Operations"
tags: ["Deployment", "Docker Compose", "VPS"]
---

An AI coding agent can produce working code without putting it on the internet. Publishing it means deciding what must stay running, giving it a public HTTPS address, and checking that it works from outside your machine.

## Choose hosting based on what actually runs

If the build produces only HTML, CSS, JS and static assets, use a static host. You do not need a VPS just to serve those files. [GitHub describes what Pages can serve](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).

If the app has a server process, API, background worker, or database, deploy those pieces where they can actually run. A VPS with Docker Compose is one option if the repository already has a working Compose setup. A managed application host can be simpler if you do not want to maintain the server yourself. MayPlane is not needed to publish a static site and does not replace a web host or CI pipeline.

## Ask the agent to make a plan before opening SSH

Start with a review prompt: “Read the repository. Identify the build and startup commands, required environment variable names, persistent volumes, and the health endpoint. Draft a deployment plan and a rollback plan. Do not connect to production or change anything.”

Review the result against the repository. Test the build locally or in CI. On a VPS, keep credentials out of Git and browser bundles. Do not expose a database or development server to the internet. If an update touches real data, plan to back it up and verify you can restore it.

## Deploy an existing Compose app

On a staging VPS first, put the reviewed code and server-side configuration in place. From the directory containing the Compose file, a typical repository with a `build:` section uses:

```sh
docker compose config --quiet
docker compose up -d --build
docker compose ps
docker compose logs --tail=80
```

This example assumes Docker and Compose are installed and the project already defines its services. The `up` command starts or recreates containers, so do not run it blindly on a live project. Use the repository's deployment steps if it pulls prebuilt images or needs migrations. [Docker's production Compose guide](https://docs.docker.com/compose/how-tos/production/) explains the differences.

Point your domain's DNS at the server, configure the app's production reverse proxy and HTTPS, then test the public URL from another network. If your app exposes a health endpoint, test its real path rather than assuming it is `/health`. A running container is not proof that the public route works. For rollback, retain the previous known-good release and handle database changes separately.

## Check the live service in MayPlane

Once the app is running, connect the VPS, open **Services → Add service**, and discover the Docker Compose component. If there is a health URL reachable from that machine, configure the HTTP check. Open the component's logs, link the service to its project folder, and open the project chat to review a symptom with your agent. Ask it to distinguish what the logs show from what it infers before approving any action.

[Try the HTTP 503 investigation in the interactive demo](../../demo/#sandbox) before connecting your own server. It's a sample scenario, not a live deployment. For the next step on your own VPS, see [Docker monitoring and log analysis in MayPlane](../../use-cases/docker-management/).
