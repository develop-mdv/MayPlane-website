import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import config from '../astro.config.mjs';

const origin=new URL(config.site).origin;
const base=(config.base||'/').replace(/\/$/,'');
const root=resolve('dist');
const read=(path)=>readFile(join(root,path),'utf8');
const sitemap=await read('sitemap.xml');
const robots=await read('robots.txt');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url])=>url.replaceAll('&amp;','&'));
assert(urls.length>0&&urls.length===new Set(urls).size,'Missing or duplicate sitemap URLs');
assert(robots.includes('Sitemap: '+origin+base+'/sitemap.xml'),'robots.txt must advertise the canonical sitemap');
assert(!/^\s*Disallow:\s*\/\s*$/im.test(robots),'robots.txt blocks the whole site');
const tagAttr=(tag,key)=>new RegExp('(?:^|\\s)'+key+'="([^"]*)"','i').exec(tag)?.[1];
const urlSet=new Set(urls);
const locales=['en','ru','x-default'];
const checked=new Map();
const titles=new Map();
for(const href of urls){
  const u=new URL(href);
  assert(u.origin===origin&&u.pathname.startsWith(base+'/')&&u.pathname.endsWith('/')&&!u.search&&!u.hash,'Noncanonical sitemap URL: '+href);
  assert(!u.pathname.includes('/panel-sandbox/'),'Internal demo frame must not be in sitemap');
  const relative=u.pathname.slice(base.length).replace(/^\//,'');
  const html=await read(relative+'index.html');
  const links=[...html.matchAll(/<link\b[^>]*>/gi)].map(([tag])=>tag);
  const canonicals=links.filter(tag=>tagAttr(tag,'rel')==='canonical');
  assert.equal(canonicals.length,1,href+' needs one canonical');
  assert.equal(tagAttr(canonicals[0],'href'),href,href+' canonical mismatch');
  const alt=Object.fromEntries(links.filter(tag=>tagAttr(tag,'rel')==='alternate'&&tagAttr(tag,'hreflang')).map(tag=>[tagAttr(tag,'hreflang'),tagAttr(tag,'href')]));
  for(const lang of locales) assert(urlSet.has(alt[lang]),href+' has invalid alternate '+lang);
  const locale=relative==='ru/'||relative.startsWith('ru/')?'ru':'en';
  assert.equal(alt[locale],href,href+' is missing its self alternate');
  assert.equal(alt['x-default'],alt.en,href+' x-default must point to English');
  assert(html.includes('<html lang="'+locale+'"'),href+' language mismatch');
  assert(!/<meta[^>]*name="(?:robots|googlebot)"[^>]*content="[^"]*noindex/i.test(html),href+' is not indexable');
  const title=/<title>([^<]+)<\/title>/.exec(html)?.[1].trim();
  assert(title&&/<meta name="description" content="[^"]+"/.test(html),href+' needs searchable metadata');
  const titleKey=locale+':'+title.toLowerCase();
  assert(!titles.has(titleKey),href+' shares its search title with '+titles.get(titleKey));
  titles.set(titleKey,href);
  checked.set(href,alt);
}
for(const [href,alt] of checked){
  for(const lang of ['en','ru']){
    const other=checked.get(alt[lang]);
    for(const key of locales) assert.equal(other[key],alt[key],href+' lacks reciprocal alternates');
  }
}
for(const path of ['panel-sandbox/index.html','panel-sandbox/service-card-en.html','panel-sandbox/service-card-ru.html']){
  const html=await read(path);
  assert(/<meta[^>]*name="robots"[^>]*content="noindex"/i.test(html),path+' must remain noindex');
}
console.log(`SEO verified: ${urls.length} canonical pages, reciprocal EN/RU alternatives, and noindex on the three embedded demo documents.`);
