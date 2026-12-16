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
2. Push/review the source on `main`. Push and pull request events only validate and save a production artifact; they do not publish.
3. When you want to publish, open **Actions → Build and verify MayPlane website → Run workflow**, select `main`, and run it. The deployment job uploads the checked `dist/` build to Pages. The job reports the actual public URL.
4. Open the public URL and check both languages, the demo, installation commands and mobile navigation.

The default public URL is `https://develop-mdv.github.io/MayPlane-website/`. Keep the case of the repository slug. See [Astro's GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) and [GitHub's Pages documentation](https://docs.github.com/en/pages).

## Custom domain

1. Verify ownership in GitHub **account settings → Pages** using the TXT record GitHub gives you. See [GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).
2. Add the exact domain under this repository's **Settings → Pages → Custom domain**. For a subdomain use a DNS CNAME to `develop-mdv.github.io`, not a repository URL. For an apex domain configure the current A/AAAA or ALIAS/ANAME records listed in the [GitHub DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#dns-records-for-your-custom-domain). Avoid wildcard records. The GitHub Actions deployment does not require a repository `CNAME` file.
3. In **Settings → Secrets and variables → Actions → Variables**, set `SITE_URL` to the HTTPS origin only and `SITE_BASE` to `/`. Use the same HTTPS origin the Pages settings will serve. Run the manual workflow again so internal links, canonical URLs, language alternates, RSS and sitemap use the new host.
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
