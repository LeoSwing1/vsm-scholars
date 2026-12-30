import pw from '/opt/npm-tools/node_modules/playwright/index.js';
const { chromium } = pw; import { spawn } from 'node:child_process';
const srv=spawn('npx',['http-server','dist','-p','5825','-s','--silent'],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,2100));
const routes=['/','/digital-marketing-course-in-meerut/','/seo-course-in-meerut/','/google-ads-course-in-meerut/',
 '/video-editing-course-in-meerut/','/digital-marketing-institute-in-meerut/','/faq/','/blog/','/courses/','/about/'];
const b=await chromium.launch();
for(const [w,h,mob,tag] of [[1440,900,false,'desktop'],[390,844,true,'mobile '],[1900,900,false,'wide   '],[320,568,true,'small  ']]){
 const c=await b.newContext({viewport:{width:w,height:h},isMobile:mob}); const p=await c.newPage(); const bad=[];
 for(const r of routes){
  const errs=[]; p.removeAllListeners('pageerror'); p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('http://127.0.0.1:5825'+r,{waitUntil:'load'}); await p.waitForTimeout(r==='/'?3300:1000);
  const hh=await p.evaluate(()=>document.body.scrollHeight);
  for(let y=0;y<hh;y+=620){await p.evaluate(v=>window.scrollTo(0,v),y);await p.waitForTimeout(13);}
  await p.waitForTimeout(430);
  const d=await p.evaluate(()=>{
   const inputs=[...document.querySelectorAll('form input[type=text],form input[name=name],form input[type=tel]')];
   const unstyled=inputs.filter(i=>i.offsetHeight>0&&i.getBoundingClientRect().height<30).length;
   return {ov:document.documentElement.scrollWidth-document.documentElement.clientWidth,
    hid:[...document.querySelectorAll('.rvl,.sec>.wrap,.cstrip,.prose')].filter(e=>e.offsetHeight>0&&parseFloat(getComputedStyle(e).opacity)<0.95).length,
    h1:document.querySelectorAll('h1').length, splash:!!document.querySelector('#sp'),
    big:[...document.querySelectorAll('svg,img')].filter(s=>{const x=s.getBoundingClientRect();return x.width>220||x.height>220;}).length,
    unstyled};});
  if(d.ov>0||d.hid||d.h1!==1||d.splash||d.big||d.unstyled||errs.length)
   bad.push(`${r} ov=${d.ov} hid=${d.hid} h1=${d.h1} bigSvg=${d.big} unstyledInputs=${d.unstyled} ${errs[0]||''}`);
 }
 console.log(tag.padEnd(10), bad.length?'ISSUES\n  '+bad.join('\n  '):`${routes.length} routes clean`);
 await c.close();
}
await b.close(); srv.kill();
