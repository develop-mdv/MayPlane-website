# Organic search: EN and RU

First pass: 17 December 2026. These are candidate queries, not measured volumes, current rankings, or promises. Keep a single primary page per intent in each language. English and Russian URLs are different localized pages with reciprocal hreflang, not regional copies.

| Intent | English query examples | Russian query examples | Primary pages (default / RU) |
| --- | --- | --- | --- |
| Browser UI for one agent | Codex web UI self-hosted; Claude Code web UI; OpenCode web UI | веб-интерфейс Codex; Claude Code в браузере; веб-интерфейс OpenCode | `/integrations/codex/`, `/integrations/claude-code/`, `/integrations/opencode/`; mirrored under `/ru/` |
| One panel for several agents | self-hosted dashboard for AI coding agents; web UI for Codex Claude Code and OpenCode | панель для ИИ-агентов на своём сервере; панель для Codex Claude Code и OpenCode | `/use-cases/self-hosted-ai/` for architecture and hosting; `/integrations/` for choosing an agent; mirrored under `/ru/` |
| Follow work from a phone | Codex from phone self-hosted; remote AI coding from mobile browser | Codex с телефона; Claude Code с телефона на своём сервере | `/use-cases/remote-development/` and `/ru/use-cases/remote-development/` |
| Monitor an existing VPS | self-hosted VPS monitoring; VPS CPU RAM disk monitoring | мониторинг VPS CPU память диск; мониторинг VPS и логов | `/use-cases/server-monitoring/` and `/ru/use-cases/server-monitoring/` |
| Connect an incident to logs and a project | Docker monitoring with AI; Docker Compose log analysis | мониторинг Docker и логи; диагностика Docker Compose с ИИ | `/use-cases/docker-management/` and `/ru/use-cases/docker-management/` |
| Walk through a specific symptom | Docker Compose HTTP 503 troubleshooting with AI; Docker logs for a failing service | HTTP 503 Docker Compose логи; как разобрать сбой Docker с ИИ | `/blog/investigate-docker-service-failures/` and `/ru/blog/investigate-docker-service-failures/` |
| Publish a project built with an agent | deploy an app built with AI to a VPS; deploy a Claude Code app with Docker Compose | как развернуть приложение, написанное с ИИ, на VPS; как выложить проект из Claude Code в интернет | `/blog/deploy-ai-built-app-to-vps/` and `/ru/blog/deploy-ai-built-app-to-vps/` |

## What to prioritize

- A public result sample showed dedicated agent and mobile guides from [Paseo](https://paseo.sh/codex) and [Bivy](https://bivy.sh/agents/codex/), and Russian mobile-specific positioning from [detachbox](https://detachbox.com/ru/features/mobile). This shows that these queries describe a real product need, not that MayPlane already ranks or that demand has been measured.
- Deployment-intent examples include the [Vultr guide to deploying Claude Code projects](https://docs.vultr.com/how-to-deploy-claude-code-projects-on-vultr-using-coolify) and [Timeweb’s Russian VPS walkthrough](https://timeweb.com/ru/community/articles/kak-zadeploit-sayt-napisannyy-s-claude-code-na-svoy-vps). Answer the real publishing question in an editorial article. Do not rank the product as a turnkey deploy platform or add a shallow page for every “publish to the internet” variant.
- Lead with the combination that MayPlane can demonstrate: run an agent on your own machine and walk from a service check to Docker logs to the linked project chat. Broad terms like “AI for DevOps” mix many unrelated needs. Do not make a separate generic landing page for them.
- Use the existing interactive incident instead of creating thin pages for keyword variants. Keep claims accurate: this is a single-owner, self-hosted browser UI; a phone is a client, not the host; the demo uses sample data. The live agent runs only in an installed workspace.
- If first-party data shows sustained demand for a new question, add a verified walkthrough with original screenshots or a reproducible example. Don't add keyword lists, fabricated volumes, fake reviews or duplicate pages. [Google Search Essentials](https://developers.google.com/search/docs/essentials) and [Yandex indexing](https://yandex.ru/support/webmaster/ru/yandex-indexing/site-indexing) explain the intended approach.

## Measure after publication

1. Confirm production URLs, canonical tags and EN/RU alternates with `npm run check:seo` and check the production sitemap. Existing URLs have not changed; there is no need to re-add the same sitemap.
2. In Google Search Console use URL Inspection for the updated Codex, remote-development and Docker pages in both languages; in Yandex Webmaster use “Переобход страниц” for the priority Russian URLs if needed. A request to recrawl is not a guarantee of indexation.
3. In Performance reports compare 28-day periods after pages start receiving impressions. Filter by these URLs and exclude MayPlane spelling variants to keep non-branded discovery separate. Read the actual query strings, impressions, clicks and CTR; use average position as a directional metric, not a universal rank. Compare RU and EN by URL prefix, not by guessing a visitor's language from their country. No additional tracking script is needed for those reports.
4. If impressions rise but clicks do not, check whether the result answers the intent and rewrite the title or snippet copy. If the wrong page gets impressions, clarify each page's role and links instead of creating duplicates.
