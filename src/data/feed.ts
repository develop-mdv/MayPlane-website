import rss from '@astrojs/rss';
import {getCollection} from 'astro:content';
import {link,pick,type Lang} from './site';
export async function feed(site:URL,lang:Lang){
 const posts=(await getCollection('blog')).filter(p=>p.id.startsWith(lang+'/')).toSorted((a,b)=>b.data.date.getTime()-a.data.date.getTime());
 return rss({title:pick(lang,'MayPlane field notes','Блог MayPlane'),description:pick(lang,'Guides for a workspace you host yourself.','Практические инструкции по работе с MayPlane.'),site,customData:'<language>'+lang+'</language>',items:posts.map(p=>({title:p.data.title,description:p.data.description,pubDate:p.data.date,link:link(lang,'blog/'+p.id.slice(3)),categories:[p.data.category,...p.data.tags]}))});
}
