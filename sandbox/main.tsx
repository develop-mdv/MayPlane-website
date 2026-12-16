import {useEffect, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import {LanguageProvider,useLanguage} from '@/components/language';
import {PanelAuth} from '@/components/panel-auth';
import Workspace from '@/components/workspace-main';
import '@/app/globals.css';
import '@/app/workspace.css';
import '@/app/workspace-files.css';
import '@/app/workspace-settings.css';
import './sandbox.css';
import {installDemoTransport} from './mock';

const lang=new URLSearchParams(location.search).get('lang')==='ru'?'ru':'en';
installDemoTransport(lang);
const translated=(en:string,ru:string)=>lang==='ru'?ru:en;
document.documentElement.lang=lang;
document.addEventListener('click',(event)=>{
  const hit=event.target instanceof Element?event.target.closest('a[href]'):null;
  if (hit && !hit.getAttribute('href')?.startsWith('#')) event.preventDefault();
},true);
function Locale({children}:{children:ReactNode}){
 const {setLocale}=useLanguage();
 useEffect(()=>{setLocale(lang);},[setLocale]);
 return children;
}
function Demo(){
 return <LanguageProvider><Locale><div className="demo-notice" role="note">
   <strong>{translated('Demo mode','Демо-режим')}</strong>
   <span>{translated('Sample data · scripted replies · no real connections','Пример данных · ответы по сценарию · без реальных подключений')}</span>
   <button type="button" onClick={()=>location.reload()}>{translated('Reset','Сбросить')}</button>
 </div><PanelAuth><Workspace/></PanelAuth></Locale></LanguageProvider>;
}
createRoot(document.getElementById('root')!).render(<Demo/>);
