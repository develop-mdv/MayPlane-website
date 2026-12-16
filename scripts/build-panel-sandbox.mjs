import {createHash} from 'node:crypto';
import {cp,mkdtemp,mkdir,readFile,rm,writeFile,access} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';

const pin='afe479d0147aec2c4deb452f8ccfd29f86a38f40';
const archiveSha='085e1245440cb933ac3b04900f8886f5dcd33f17499953fb3283e992a9389715';
const originalCwd=process.cwd();
const site=fileURLToPath(new URL('../',import.meta.url));
const buildDir=await mkdtemp(join(tmpdir(),'mayplane-panel-'));
const devRoot=process.env.MAYPLANE_DEMO_SOURCE;
const source=devRoot ? resolve(devRoot) : buildDir;
const dest=join(site,'public','panel-sandbox');
const input=join(source,'.website-demo');
try {
  if(!devRoot){
    const archive=join(buildDir,'source.tar.gz');
    const url='https://codeload.github.com/develop-mdv/MayPlane/tar.gz/'+pin;
    for(let i=0;;i++){
      try {
        const response=await fetch(url,{signal:AbortSignal.timeout(25000)});
        if(!response.ok) throw new Error('HTTP '+response.status);
        const data=Buffer.from(await response.arrayBuffer());
        if(createHash('sha256').update(data).digest('hex')!==archiveSha) throw new Error('MayPlane source SHA-256 mismatch');
        await writeFile(archive,data);break;
      } catch(error) { if(i===2) throw error; }
    }
    execFileSync('tar',['-xzf',archive,'--strip-components=1','-C',source],{stdio:'inherit'});
    execFileSync('npm',['ci','--include=dev','--ignore-scripts','--no-audit','--no-fund'],{cwd:source,stdio:'inherit'});
  }
  await cp(join(site,'sandbox'),input,{recursive:true});
  const require=createRequire(join(source,'package.json'));
  const load=(name)=>import(pathToFileURL(require.resolve(name)).href);
  const [{build},{default:react},{default:tailwind}]=await Promise.all([load('vite'),load('@vitejs/plugin-react'),load('@tailwindcss/postcss')]);
  const panelSrc=join(source,'components','agent-icon.tsx');
  process.chdir(source);
  await build({
    root:source,configFile:false,publicDir:false,base:'./',
    define:{'process.env.NODE_ENV':JSON.stringify('production'),'process.env':JSON.stringify({})},
    plugins:[react(),{
      name:'mayplane-panel-portability',
      enforce:'pre',
      resolveId(id){
        // No real terminals or file uploads/previews in the no-network demo.
        if(id==='./workspace-pdf') return '\0demo-no-pdf';
        if(id==='./server-console') return '\0demo-no-terminal';
        if(id==='@/hooks/use-browser-dictation') return '\0demo-no-dictation';
      },
      load(id){
        const note=`const ru=new URLSearchParams(location.search).get('lang')==='ru';
          const note=(en,ruText)=>React.createElement('p',{role:'status',className:'inspector-note'},ru?ruText:en); `;
        if(id==='\0demo-no-pdf') return `import React from 'react'; ${note}
          export default ()=>note('File previews are not available in the demo.','Предпросмотр файлов недоступен в демо.');`;
        if(id==='\0demo-no-dictation') return 'export const useBrowserDictation=()=>({capture:null,error:"",start(){},stop(){return false},clearError(){}});';
        if(id==='\0demo-no-terminal') return `import React from 'react'; ${note}
          export const ServerConsole=()=>note('Terminal access is not available in the demo.','Терминал недоступен в демо.');
          export const ConsoleSession=ServerConsole;`;
      },
      transform(code,id){
        if(id===join(source,'components','workspace-main.tsx')) return code.replace(/^\s*navigator\.serviceWorker\?\.(?:add|remove)EventListener\('message', onMessage\);/gm,'').replace('[...sections, settings].map','sections.map').replace("navigate('settings'", "navigate('chat'");
        if(id===join(source,'components','service-design.tsx')) return code
          .replace('/service-card-design?lang=${locale}','./service-card-${locale}.html')
          .replace('allow-scripts allow-popups allow-popups-to-escape-sandbox','allow-scripts');
        if(id===panelSrc) return code.replace('/agent-icons/','./agent-icons/');
        if(id===join(source,'app','globals.css')) return code.replace("@import 'tailwindcss';","@import 'tailwindcss' source('../');");
        if(id===join(source,'app','workspace.css')) return code.replace("url('/favicon.svg')","url('../public/favicon.svg')");
      }
    }],
    resolve:{alias:{'@':source}},
    css:{postcss:{plugins:[tailwind()]}},
    build:{outDir:dest,emptyOutDir:true,sourcemap:false,license:true,
      lib:{entry:join(input,'main.tsx'),name:'MayPlaneDemo',formats:['iife'],fileName:()=> 'panel.js',cssFileName:'panel'}
    }
  });
  await mkdir(dest,{recursive:true});
  await Promise.all([cp(join(input,'index.html'),join(dest,'index.html')),cp(join(source,'LICENSE'),join(dest,'LICENSE')),cp(join(source,'public','agent-icons'),join(dest,'agent-icons'),{recursive:true})]);
  // The actual MayPlane design route normally serves its CSP as HTTP headers.
  // GitHub Pages serves static files, so retain the hash and resource policy in a meta tag.
  // The nested iframe already disallows same-origin, popups and top navigation.
  const nativeRoute=join(input,'native-card-route.ts');
  const nativeRouteSource=await readFile(join(source,'app','service-card-design','route.ts'),'utf8');
  await writeFile(nativeRoute,nativeRouteSource.replace('@/lib/service-design-frame.mjs','../lib/service-design-frame.mjs'));
  const {GET}=await import(pathToFileURL(nativeRoute).href);
  for(const lang of ['en','ru']){
    const response=GET(new Request('https://mayplane.invalid/service-card-design?lang='+lang));
    const header=response.headers.get('Content-Security-Policy');
    if(!header?.includes("script-src 'sha256-")) throw new Error('Missing MayPlane design script hash');
    const policy=header.split('; ').filter(directive=>!/^frame-ancestors |^sandbox /.test(directive)).join('; ');
    const html=(await response.text()).replace('<meta charset="utf-8">',
      '<meta charset="utf-8">\n<meta name="robots" content="noindex">\n<meta http-equiv="Content-Security-Policy" content="'+policy+'">');
    await writeFile(join(dest,'service-card-'+lang+'.html'),html);
  }
  await Promise.all(['panel.js','panel.css'].map(name=>access(join(dest,name))));
  console.log('Built the pinned MayPlane workspace for the website sandbox.');
} finally {
  process.chdir(originalCwd);
  if(devRoot) await rm(input,{recursive:true,force:true});
  await rm(buildDir,{recursive:true,force:true});
}
