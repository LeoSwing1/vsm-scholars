import pw from '/opt/npm-tools/node_modules/playwright/index.js';
const { chromium } = pw; import { spawn } from 'node:child_process';
const srv=spawn('npx',['http-server','dist','-p','5417','-s','--silent'],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,2100));
const routes=['/','/about/','/contact/','/courses/','/free-demo-class/','/placements/','/admissions/','/blog/','/faq/',
 '/courses/digital-marketing/','/courses/app-development/','/courses/web-development/javascript/','/courses/video-editing/audio/'];
const b=await chromium.launch();
for(const [w,h,mob,tag] of [[1440,900,false,'desktop 1440'],[390,844,true,'mobile 390'],[2560,1440,false,'wide 2560'],[844,390,true,'landscape 844'],[320,568,true,'small 320']]){
 const c=await b.newContext({viewport:{width:w,height:h},isMobile:mob}); const p=await c.newPage(); const bad=[];
 for(const r of routes){
  const errs=[]; p.removeAllListeners('pageerror'); p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('http://127.0.0.1:5417'+r,{waitUntil:'load'}); await p.waitForTimeout(850);
  const hh=await p.evaluate(()=>document.body.scrollHeight);
  for(let y=0;y<hh;y+=620){await p.evaluate(v=>window.scrollTo(0,v),y);await p.waitForTimeout(16);}
  await p.waitForTimeout(520);
  const d=await p.evaluate(()=>({
   ov:document.documentElement.scrollWidth-document.documentElement.clientWidth,
   hid:[...document.querySelectorAll('.rvl,.sec>.wrap,.cstrip,.notes,.prose')].filter(e=>e.offsetHeight>0&&parseFloat(getComputedStyle(e).opacity)<0.95).length,
   splash:!!document.querySelector('#sp'), h1:document.querySelectorAll('h1').length,
   strip:!!document.querySelector('.cstrip'), tel:document.querySelectorAll('a[href^="tel:"]').length,
   bro:document.querySelectorAll('[data-brochure]').length, modal:!!document.getElementById('bmo'),
   count:(document.body.innerText.match(/\b371\b/g)||[]).length }));
  if(d.ov>0||d.hid||d.splash||d.h1!==1||!d.strip||!d.tel||!d.bro||!d.modal||d.count||errs.length)
   bad.push(`${r} ov=${d.ov} hid=${d.hid} splash=${d.splash} h1=${d.h1} tel=${d.tel} bro=${d.bro} count=${d.count} ${errs[0]||''}`);
 }
 console.log(tag.padEnd(15), bad.length?'ISSUES\n  '+bad.join('\n  '):`${routes.length} routes clean`);
 await c.close();
}
/* brochure end to end, still working after the rail change */
const c2=await b.newContext({viewport:{width:1440,height:900},acceptDownloads:true}); const p2=await c2.newPage();
await p2.goto('http://127.0.0.1:5417/',{waitUntil:'load'}); await p2.waitForTimeout(2300);
await p2.locator('.hcta button[data-brochure]').click(); await p2.waitForTimeout(700);
await p2.locator('.bmf input[name=name]').fill('Ravi Sharma');
await p2.locator('.bmf input[name=age]').fill('19');
const dl=p2.waitForEvent('download',{timeout:40000});
await p2.locator('.bmf button[type=submit]').click();
const d=await dl; await d.saveAs('/tmp/final.pdf');
console.log('brochure download:', d.suggestedFilename());
/* reduced motion */
const rm=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}); const rp=await rm.newPage();
const re=[]; rp.on('pageerror',e=>re.push(String(e)));
await rp.goto('http://127.0.0.1:5417/',{waitUntil:'load'}); await rp.waitForTimeout(2200);
console.log('reduced motion: splash cleared =', !(await rp.$('#sp')), '| rail buttons =', (await rp.$$('.rcta button[data-brochure]')).length, '| errors =', re.length);
await b.close(); srv.kill();
