# MayPlane website

The bilingual website for [MayPlane](https://github.com/develop-mdv/MayPlane). This repository only builds the static site. It does not install or run the MayPlane panel.

## Local development

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run check:links
npm run preview
```

With the default project URL, open the URL printed by Astro, including `/MayPlane-website/`. The production package is `dist/`; do not commit generated files. For a root-hosted local preview, set `SITE_BASE=/` on both build and preview. Run the link check with the same configuration as the build.

## Publish through GitHub Pages

1. In **Settings → Pages**, choose **GitHub Actions** as the source.
2. Push/review the source on `main`. After a successful check and build, pushes to `main` publish the static site. Pull requests validate and save a production artifact, but do not publish.
3. To rebuild and deploy manually, open **Actions → Build and verify MayPlane website → Run workflow**, select `main`, and run it. The deployment job uploads the checked `dist/` build to Pages. The job reports the actual public URL.
4. Open the public URL and check both languages, the demo, installation commands and mobile navigation.

The default public URL is `https://develop-mdv.github.io/MayPlane-website/`. Keep the case of the repository slug. See [Astro's GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) and [GitHub's Pages documentation](https://docs.github.com/en/pages).

## Custom domain

1. Verify ownership in GitHub **account settings → Pages** using the TXT record GitHub gives you. See [GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).
2. Add the exact domain under this repository's **Settings → Pages → Custom domain**. For a subdomain use a DNS CNAME to `develop-mdv.github.io`, not a repository URL. For an apex domain configure the current A/AAAA or ALIAS/ANAME records listed in the [GitHub DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#dns-records-for-your-custom-domain). Avoid wildcard records. The GitHub Actions deployment does not require a repository `CNAME` file.
3. Re-run the workflow after changing the Pages domain. The deploy build reads the host and base path directly from GitHub Pages, so asset URLs, canonical links and the sitemap follow the new domain. Optional `SITE_URL` and `SITE_BASE` Actions variables override the detected values; remove stale overrides or set them to the new HTTPS origin and `/`.
4. After the DNS check and certificate issuance, enable **Enforce HTTPS** and verify navigation and static files on the domain. Submit the production sitemap in Google Search Console, Bing Webmaster Tools and Yandex Webmaster once ownership is verified.

## Editing the site

- Update shared links, installed version and commands in `src/data/site.ts`. GitHub stars and the latest published release are checked at build time. The recommended stable pin is a separate editorial choice; update it only after checking the product's installation documentation and existing captures. Unavailable API data must not display as zero stars or a fabricated release.
- Edit the route or component with the copy you want to change. Maintain English and Russian copy together. Update `src/data/guides.ts` for guide sections. The shared link helpers apply the Pages prefix to both languages and static assets.
- Replace app screenshots only with actual captures from MayPlane. Keep the provenance and data context for each asset: upstream URL or commit, locale, app version if known, and whether the content uses demo data. Store public images in `public/media`, using WebP for captures; name the file consistently in its localized alt text. Do not copy tokens, private hosts, project files or user data into a capture.
- Add a paired `src/content/blog/en/<slug>.md` and `src/content/blog/ru/<slug>.md`, keeping the slug identical between languages. Copy the frontmatter of an existing post: title, description, date, updated date, author, category, tags and a real cover. Use headings for the table of contents, fenced blocks with a language identifier, and checked links. Build and verify the resulting route, language switch, linked posts and feed.

## Optional integrations

Analytics is disabled by default. To enable Umami, set both `PUBLIC_UMAMI_SCRIPT` (HTTPS script URL) and `PUBLIC_UMAMI_WEBSITE_ID` in GitHub Actions variables. Use a configured site ID and validate how your Umami instance handles consent, IPs, cookies and retention before enabling it. Event clicks are not installs or activations.

The site uses GitHub API data only during the build. Optionally pass a read-only `GH_READ_TOKEN` to the build process if anonymous API access is rate-limited; never use a `PUBLIC_` prefix for this token. The production package works without GitHub API requests by the visitor.

## Content and growth

Prioritize people who reach a first agent session or a first service log over raw page views. Publish scenario-based articles with verifiable commands, update posts when release behavior changes, and use [Discussions](https://github.com/develop-mdv/MayPlane/discussions) to collect installation friction. Add comparisons only after verifying dated, primary evidence for both products. Keep unfinished routes out of the sitemap.

For HTML-tag site ownership verification, set the relevant token in `PUBLIC_GOOGLE_VERIFICATION`, `PUBLIC_BING_VERIFICATION`, or `PUBLIC_YANDEX_VERIFICATION` under Actions variables, then rebuild and publish. DNS verification does not need these values.

For an optional external dead-link pass, run `CHECK_EXTERNAL=1 npm run check:links`. The online pass flags explicit 404/410 responses and lists blocked or rate-limited destinations separately for manual confirmation. CI always validates local links and asset paths without depending on external websites.

## Media provenance and reproducibility

`scripts/media.json` pins the desktop and mobile WebP captures to MayPlane commit `afe479d0147aec2c4deb452f8ccfd29f86a38f40`, and the two MP4s and English subtitle tracks to release `v0.2.0`. The build downloads missing originals and checks every SHA-256; it reuses valid local copies. The browser does not need to fetch product media from GitHub after publication. The hero thumbnail and social preview are resized or framed versions of the authentic product capture. The logo and agent marks come from the same commit, with the original [icon notices](public/agents/NOTICE.txt). The product screens show sample data. The site's prose distinguishes current UI imagery from the stable installation instructions. No competitor imagery is included.

The homepage and demo page also use the project owner’s December 30, 2026 presentation, committed separately under `public/presentation/` (landscape 1280×720 and portrait 720×1280, both 40 seconds, H.264/AAC with fast-start MP4 and poster frames). It illustrates a sample workflow with English on-screen text. The player shows the matching format at the 768 px breakpoint, loads video only on demand, and preserves the older incident walkthrough on the demo page. Keep future replacements in both aspect ratios, with demo-only data and matching poster frames.

## Published routes and planned comparisons

Each page below has an English version and a `/ru/` counterpart. The release instructions are on `/docs/#install`.

- Home, `/features/`, `/integrations/`, `/integrations/{codex,claude-code,opencode}/`
- `/use-cases/` and remote development, self-hosted AI, homelab, server monitoring and Docker management guides
- `/demo/`, `/docs/`, `/changelog/`
- `/blog/` and five articles: getting started, one workspace for coding agents, connecting a home computer, investigating Docker issues, and building a service dashboard
- `/rss.xml`, `/ru/rss.xml`, `/sitemap.xml` and `/robots.txt`

Comparison guides can use the same bilingual route data and section renderer as `src/data/guides.ts`. Add entries under `comparisons/<product>` only after verifying dated sources and making both translations useful. Unwritten comparisons are not exposed as links or included in the sitemap.

## Interactive MayPlane sandbox

The EN/RU demo pages mount the authentic workspace UI inside a sandboxed iframe only after a visitor clicks the launch button. The build downloads and verifies the pinned MayPlane source archive, compiles the browser UI with the product's lockfile, and writes the generated files to `public/panel-sandbox/`. The iframe has no network connection to the panel API, machines, or AI providers. `sandbox/mock.ts` serves the sample checkout incident, models, and scripted chat responses in page memory. Terminal access, real connections, attachments and account management are not available. Closing or resetting the demo clears session data.

To update the sample workflow, edit `sandbox/mock.ts`. If you change the upstream revision, update the source archive digest in `scripts/build-panel-sandbox.mjs`, rebuild, and re-check the real service, log, agent/model selection and chat interactions on desktop and mobile. The production static site does not need the upstream package installation or a backend at runtime.

## Search and tracking

The production sitemap is `/sitemap.xml`. `npm run check:seo` verifies that each indexable page has a canonical, reciprocal EN/RU alternatives and searchable metadata, and that the three embedded demo frames stay `noindex`. The IndexNow text file is a public ownership proof, not an account credential. Submit URLs only on substantive changes, not on every deploy.

Use the verified website properties in Google Search Console and Yandex Webmaster for organic queries, impressions and clicks. Umami stays disabled unless both public configuration values are explicitly set. If you enable it, prefer aggregated campaign and funnel events; never include chat text, tokens, machine names or project details in analytics. An installer-copy or GitHub click is not an installation.
