import type {APIRoute} from 'astro';
import {getCollection} from 'astro:content';
import {guides} from '../data/guides';
import {link,languages,type Lang} from '../data/site';

const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export const GET:APIRoute=async({site})=>{
  const posts=await getCollection('blog');
  const dates=new Map(posts.map(a=>[a.id,a.data.updated.toISOString().slice(0,10)]));
  const slugs=['','demo','blog',...guides.map(x=>x.slug),...posts.filter(a=>a.id.startsWith('en/')).map(a=>'blog/'+a.id.slice(3))];
  const href=(l:Lang,s:string)=>escape(new URL(link(l,s),site).href);
  const rows=languages.flatMap(l=>slugs.map(s=>{
    const date=s.startsWith('blog/')?dates.get(l+'/'+s.slice(5)):undefined;
    return '  <url><loc>'+href(l,s)+'</loc>'+(date?'<lastmod>'+date+'</lastmod>':'')
      +languages.map(other=>'<xhtml:link rel="alternate" hreflang="'+other+'" href="'+href(other,s)+'"/>').join('')
      +'<xhtml:link rel="alternate" hreflang="x-default" href="'+href('en',s)+'"/></url>';
  }));
  const xml=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',...rows,'</urlset>',''].join('\n');
  return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
