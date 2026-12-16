import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL?.trim() || 'https://develop-mdv.github.io';
const suppliedBase = process.env.SITE_BASE?.trim() || undefined;
const base = suppliedBase !== undefined
  ? '/' + suppliedBase.trim().replace(/^\/+|\/+$/g, '')
  : new URL(site).origin === 'https://develop-mdv.github.io' ? '/MayPlane-website' : '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
