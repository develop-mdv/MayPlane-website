import {defineCollection} from 'astro:content';
import {z} from 'astro/zod';
import {glob} from 'astro/loaders';
const blog=defineCollection({
 loader:glob({pattern:'**/*.md',base:'./src/content/blog',generateId:({entry})=>entry.replace(/\.md$/,'')}),
 schema:z.object({title:z.string(),description:z.string(),date:z.coerce.date(),updated:z.coerce.date(),author:z.string(),category:z.string(),tags:z.array(z.string()),cover:z.string()})
});
export const collections={blog};
