import type {APIRoute} from 'astro';
import {getCollection} from 'astro:content';
import {guides} from '../data/guides';
import {link,languages,type Lang} from '../data/site';
export const GET:APIRoute=async({site})=>{
 const slugs=['','demo','blog',...guides.map(x=>x.slug),...(await getCollection('blog')).filter(a=>a.id.startsWith('en/')).map(a=>'blog/'+a.id.slice(3))];
 const href=(l:Lang,s:string)=>new URL(link(l,s),site).href.replaceAll('&','&amp;');
 const xml='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+languages.flatMap(l=>slugs.map(s=>'<url><loc>'+href(l,s)+'</loc>'+languages.map(other=>'<xhtml:link rel="alternate" hreflang="'+other+'" href="'+href(other,s)+'"/>').join('')+'<xhtml:link rel="alternate" hreflang="x-default" href="'+href('en',s)+'"/></url>')).join('')+'</urlset>';
 return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
