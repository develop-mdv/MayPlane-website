import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
const manifest=JSON.parse(await readFile(new URL('./media.json',import.meta.url),'utf8'));
const dest=new URL('../public/media/',import.meta.url);
await mkdir(dest,{recursive:true});
const hash=(data)=>createHash('sha256').update(data).digest('hex');
let count=0;
await Promise.all(manifest.map(async ({file,url,sha256})=>{
 const out=new URL(file,dest);
 const existing=await readFile(out).catch(()=>null);
 if(existing && hash(existing)===sha256) return;
 for(let retry=0;retry<3;retry++){
  try{
   const r=await fetch(url,{signal:AbortSignal.timeout(20000)});
   if(!r.ok) throw new Error('HTTP '+r.status);
   const data=Buffer.from(await r.arrayBuffer());
   if(hash(data)!==sha256) throw new Error('SHA-256 mismatch');
   const tmp=new URL(file+'.part',dest);
   await writeFile(tmp,data); await rename(tmp,out);count++;return;
  }catch(e){if(retry===2) throw new Error('Could not verify MayPlane asset '+file,{cause:e});}
 }
}));
console.log(`Verified ${manifest.length} original MayPlane assets (${count} downloaded).`);
