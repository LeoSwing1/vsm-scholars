import pw from '/opt/npm-tools/node_modules/playwright/index.js';
const { chromium } = pw; import { spawn } from 'node:child_process';
const srv=spawn('npx',['http-server','dist','-p','5877','-s','--silent'],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,2100));
const routes=['/','/blog/','/courses/','/digital-marketing-course-in-meerut/','/seo-course-in-meerut/',
 '/courses/digital-marketing/','/faq/','/about/','/contact/','/digital-marketing-institute-in-meerut/'];
const b=await chromium.launch();
for(const [w,h,mob,tag] of [[1440,900,false,'desktop'],[390,844,true,'mobile '],[320,568,true,'small  ']]){
 const c=await b.newContext({viewport:{width:w,height:h},isMobile:mob}); const p=await c.newPage(); const bad=[];
 for(const r of routes){
  const errs=[]; p.removeAllListeners('pageerror'); p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('http://127.0.0.1:5877'+r,{waitUntil:'load'}); await p.waitForTimeout(r==='/'?3300:1000);
  const hh=await p.evaluate(()=>document.body.scrollHeight);
  for(let y=0;y<hh;y+=640){await p.evaluate(v=>window.scrollTo(0,v),y);await p.waitForTimeout(12);}
  await p.waitForTimeout(400);
  const d=await p.evaluate(()=>{
   const cards=[...document.querySelectorAll('.lc')];
   // the white face must cover the card or text sits on the gradient
   const broken=cards.filter(e=>{const a=getComputedStyle(e,'::after');
     return e.offsetHeight>0 && (a.content==='none'||parseFloat(a.inset||'0')>6)}).length;
   const clipped=cards.filter(e=>e.scrollHeight>e.clientHeight+2).length;
   return {ov:document.documentElement.scrollWidth-document.documentElement.clientWidth,
    h1:document.querySelectorAll('h1').length, splash:!!document.querySelector('#sp'),
    cards:cards.length, broken, clipped,
    hid:[...document.querySelectorAll('.rvl,.sec>.wrap')].filter(e=>e.offsetHeight>0&&parseFloat(getComputedStyle(e).opacity)<0.95).length};});
  if(d.ov>0||d.h1!==1||d.splash||d.broken||d.clipped||d.hid||errs.length)
   bad.push(`${r} ov=${d.ov} h1=${d.h1} brokenFace=${d.broken} clipped=${d.clipped} hid=${d.hid} ${errs[0]||''}`);
 }
 console.log(tag, bad.length?'ISSUES\n  '+bad.join('\n  '):`${routes.length} routes clean`);
 await c.close();
}
await b.close(); srv.kill();
