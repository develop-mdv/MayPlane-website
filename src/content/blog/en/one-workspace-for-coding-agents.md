---
title: "Run Codex, Claude Code and OpenCode in one workspace"
description: "Choose the right machine, folder, account and permissions before you start a chat."
date: "2026-12-16"
updated: "2026-12-16"
author: "MayPlane"
category: "Agents"
tags: ["Codex", "Claude Code", "OpenCode"]
cover: "agent-model.webp"
---

## Start with the working directory

A project points to one existing directory on one machine. If your laptop and VPS both have a checkout of the same repository, add them separately and name them so you can tell them apart. The selected CLI runs on the machine that owns the project or chat. Opening the panel from your phone does not move the CLI or copy the checkout to the phone.

## Select the account on the right machine

Open the machine in **Servers** and check the CLI. In **Settings → Agent accounts**, connect an account or pick the CLI login already present on that machine:

| Agent | Sign-in for v0.2.0 |
| --- | --- |
| Codex | ChatGPT device sign-in, OpenAI API key or the machine’s Codex profile |
| Claude Code | Anthropic API key or native sign-in on the machine |
| OpenCode | Existing profile or a provider login supported by the installed version |

Native Claude sign-in stays in that operating-system profile; another machine does not inherit it. In a new chat, choose the agent, account, model and access mode. Model availability depends on the CLI, configuration and account; MayPlane does not bundle model access.

## Give the three tools the same small task

Use a sample project with no credentials. Open three separate chats, one per agent, and ask each: “Read the project README and explain where the test entry point lives. Do not edit files.” Compare which actual files each answer cites. Browse the project’s files in MayPlane and inspect Git changes before accepting an agent’s work. If an approval appears, read its target and requested action; only grant what the task requires.

## Diagnose an empty model picker

Check that the machine is online, the intended CLI is available, and the selected account works on that machine. If the machine has several accounts, verify which one the chat is using. Refer to the [agent guide for v0.2.0](https://github.com/develop-mdv/MayPlane/blob/v0.2.0/docs/agents.md) for supported sign-in paths rather than creating duplicate credentials.
