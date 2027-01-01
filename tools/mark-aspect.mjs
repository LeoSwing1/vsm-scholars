/* The splash mark must keep its own proportions at every viewport.
   It once rendered as a flat ellipse on any short landscape screen, because a
   rule 500 lines away set a height while the main rule set width and
   aspect-ratio; it looked right in any test viewport over 560px tall, so it
   survived. This measures the rendered box against the file's intrinsic
   ratio at five sizes, both orientations. */
import pw from '/opt/npm-tools/node_modules/playwright/index.js';
import { spawn } from 'node:child_process';
const { chromium } = pw; const PORT=6512, TOL=0.02;
const srv=spawn('npx',['http-server','dist','-p',String(PORT),'-s','--silent'],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,2000));
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const bad=[];
for(const [w,h] of [[1440,900],[760,520],[390,844],[844,390],[320,568]]){
  const c=await b.newContext({viewport:{width:w,height:h}}); const p=await c.newPage();
  await p.goto(`http://127.0.0.1:${PORT}/`,{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>document.querySelector('.splogo img'),{timeout:9000}).catch(()=>{});
  await p.waitForTimeout(700);
  const m=await p.evaluate(()=>{const i=document.querySelector('.splogo img');
    if(!i) return null; const r=i.getBoundingClientRect();
    return {w:r.width,h:r.height,iw:i.naturalWidth||390,ih:i.naturalHeight||410}});
  if(!m){ bad.push(`${w}x${h}: no mark on the splash`); await c.close(); continue }
  const got=m.w/m.h, want=m.iw/m.ih;
  const off=Math.abs(got-want)/want;
  console.log(`${w}x${h}`.padEnd(10), `${Math.round(m.w)}x${Math.round(m.h)}`.padEnd(10),
              `ratio ${got.toFixed(3)} vs ${want.toFixed(3)}`, off<=TOL?'ok':'DISTORTED');
  if(off>TOL) bad.push(`${w}x${h}: mark drawn at ${got.toFixed(3)}, should be ${want.toFixed(3)}`);
  await c.close();
}
await b.close(); srv.kill();
if(bad.length){ console.log('\nMARK IS DISTORTED:'); bad.forEach(l=>console.log('  '+l)); process.exit(1) }
console.log('\nmark keeps its proportions at every viewport');
