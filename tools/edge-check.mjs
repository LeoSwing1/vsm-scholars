/* The splash must clear as ONE full-screen layer, never as tiles.
   The quadrant exit held 60fps and still shipped four black boxes at the
   corners of the screen. Comparing pixels against the settled page could not
   catch it: where the page is dark anyway, a black panel over it is
   invisible to a diff, so the check passed on exactly the frames that were
   worst. This asserts the structure instead -- anything inside the splash
   that paints a solid background has to be the size of the viewport. Four
   51% panels fail on sight, and so would any future tile. */
import pw from '/opt/npm-tools/node_modules/playwright/index.js';
import { spawn } from 'node:child_process';
const { chromium } = pw; const PORT=6510;
const srv=spawn('npx',['http-server','dist','-p',String(PORT),'-s','--silent'],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,2000));
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const bad=[];
for(const [w,h,tag] of [[1280,800,'desktop'],[390,844,'phone']]){
  const c=await b.newContext({viewport:{width:w,height:h}}); const p=await c.newPage();
  await p.goto(`http://127.0.0.1:${PORT}/`,{waitUntil:'commit'});
  await p.waitForFunction(()=>{const e=document.getElementById('sp');return e&&e.classList.contains('done')},{timeout:9000});
  const tiles=await p.evaluate(()=>{
    const sp=document.getElementById('sp'); if(!sp) return [];
    const out=[];
    sp.querySelectorAll('*').forEach(el=>{
      const cs=getComputedStyle(el), bg=cs.backgroundColor;
      if(!bg||bg==='transparent'||/rgba\(.*,\s*0\)$/.test(bg)) return;
      if(cs.display==='none'||cs.visibility==='hidden') return;
      const r=el.getBoundingClientRect(); if(r.width<2||r.height<2) return;
      const full = r.width>=innerWidth*0.99 && r.height>=innerHeight*0.99;
      if(!full) out.push({sel:el.tagName.toLowerCase()+'.'+(el.className||'(none)'),
                          w:Math.round(r.width),h:Math.round(r.height),bg});
    });
    return out;
  });
  tiles.forEach(t=>bad.push(`${tag}: ${t.sel} paints ${t.bg} over ${t.w}x${t.h} -- a tile, not a full-screen layer`));
  await c.close();
}
await b.close(); srv.kill();
if(bad.length){ console.log('THE SPLASH IS COVERING THE SCREEN IN TILES:');
  [...new Set(bad)].forEach(l=>console.log('  '+l)); process.exit(1) }
console.log('splash clears as one full-screen layer: no tiles, no box edges');
