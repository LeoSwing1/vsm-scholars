/* VSM Scholars 2026-12-04 */
(function(){
var d=document,w=window,root=d.documentElement;root.classList.add('js');
var fine=w.matchMedia('(hover:hover) and (pointer:fine)').matches;
var still=w.matchMedia('(prefers-reduced-motion:reduce)').matches;
function clamp(v,a,b){return v<a?a:v>b?b:v;}
function shown(el){return el.getClientRects().length>0;}

/* ---------- loader (home, first visit in this tab) ---------- */
var ld=d.querySelector('.loader');
function ready(){root.classList.add('ready');}
var seen=false;try{seen=sessionStorage.getItem('vsmld')==='1';sessionStorage.setItem('vsmld','1');}catch(e){}
if(ld&&shown(ld)&&!seen&&!still){var c=ld.querySelector('.ld-c'),t0=performance.now(),dur=900;
 (function tick(now){var p=clamp((now-t0)/dur,0,1),e=1-Math.pow(1-p,3);c.textContent=Math.round(e*100);
  if(p<1)requestAnimationFrame(tick);else{ld.classList.add('done');setTimeout(ready,250);setTimeout(function(){ld.classList.add('gone');},1100);}})(t0);}
else{if(ld)ld.classList.add('gone');ready();}

/* ---------- header ---------- */
var hd=d.querySelector('.hd'),lastY=0;
function onHead(){var y=w.scrollY;if(!hd)return;hd.classList.toggle('solid',y>30);
 var menuOpen=d.querySelector('.menu.open');hd.classList.toggle('hide',!menuOpen&&y>lastY&&y>400);lastY=y;}

/* ---------- menu + links ---------- */
var menu=d.querySelector('.menu');
function setMenu(o){if(!menu)return;menu.classList.toggle('open',o);d.body.style.overflow=o?'hidden':'';}
d.addEventListener('click',function(e){
 if(e.defaultPrevented)return;
 if(e.target.closest('.burger')){setMenu(true);return;}
 if(e.target.closest('.menu .x')){setMenu(false);return;}
 var a=e.target.closest('a');if(!a)return;
 if(menu&&menu.contains(a))setMenu(false);
 var h=a.getAttribute('href')||'';
 if(h.charAt(0)==='#'&&h.charAt(1)!=='/'&&h.length>1){var scope=d.getElementById('main')||d;var t=scope.querySelector('[id="'+h.slice(1)+'"]');
   if(t){e.preventDefault();w.scrollTo({top:t.getBoundingClientRect().top+w.scrollY-100,behavior:still?'auto':'smooth'});}return;}
 /* page transitions + navigation: handled by the runtime below */
});
w.addEventListener('pageshow',function(){var pt=d.querySelector('.pt');if(pt)pt.className='pt';});
d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});

var io='IntersectionObserver' in w?new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);if(en.target._count)en.target._count();}});},{rootMargin:'0px 0px -8% 0px'}):null;
var leads=[],tracks=[],pins=[],cards=[],pars=[],vrows=[],xs=[],obs=[];
var ticking=false,vel=0,prevY=w.scrollY,dragMoved=false,mqRun=false;
function all(sel){return [].slice.call(d.querySelectorAll(sel));}
function once(el,k){if(el['_'+k])return false;el['_'+k]=1;return true;}

/* ---------- per-page setup: runs on load and after every page change in the one-file site ---------- */
function init(){
 /* split headings into chars */
 all('[data-split]').forEach(function(el){if(!once(el,'sp'))return;var n=0;
  (function walk(node){[].slice.call(node.childNodes).forEach(function(ch){
   if(ch.nodeType===3){var f=d.createDocumentFragment();ch.textContent.split(/(\s+)/).forEach(function(word){
     if(!word)return;if(/^\s+$/.test(word)){f.appendChild(d.createTextNode(' '));return;}
     var wd=d.createElement('span');wd.className='wd';
     Array.from(word).forEach(function(c){var s=d.createElement('span');s.className='ch';s.style.setProperty('--d',n++);s.textContent=c;wd.appendChild(s);});f.appendChild(wd);});
    ch.parentNode.replaceChild(f,ch);}
   else if(ch.nodeType===1&&ch.tagName!=='BR')walk(ch);});})(el);
  el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());});
 /* count up */
 all('[data-count]').forEach(function(el){if(!once(el,'ct')||still)return;var to=+el.getAttribute('data-count'),suf=el.getAttribute('data-suf')||'';el.textContent='0'+suf;
  el._count=function(){var t0=performance.now();(function f(now){var p=clamp((now-t0)/1400,0,1),e=1-Math.pow(1-p,4);el.textContent=Math.round(e*to)+suf;if(p<1)requestAnimationFrame(f);})(t0);};});
 /* reveal */
 obs=obs.filter(function(el){if(el.isConnected)return true;if(io)try{io.unobserve(el);}catch(e){}return false;});
 all('[data-r],[data-split],[data-count]').forEach(function(el){if(!once(el,'rv'))return;if(io){io.observe(el);obs.push(el);}else el.classList.add('in');});
 /* lead words */
 all('.lead[data-words]').forEach(function(p){if(!once(p,'lw'))return;p.innerHTML=p.innerHTML.split(/(<[^>]+>|\s+)/).map(function(t){return(!t||/^\s+$/.test(t)||t.charAt(0)==='<')?t:'<span class="w">'+t+'</span>';}).join('');p._w=p.querySelectorAll('.w');});
 leads=all('.lead[data-words]');tracks=all('.hs');pins=all('.hpin');cards=all('.scard');pars=all('[data-speed]');vrows=all('.vrow');xs=vrows.map(function(){return 0;});
 /* magnetic buttons + tilt cards */
 if(fine&&!still){
  all('.round,.btn').forEach(function(b){if(!once(b,'mg'))return;var k=b.classList.contains('round')?.35:.18;b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*k)+'px,'+((e.clientY-r.top-r.height/2)*k)+'px)';});
   b.addEventListener('mouseleave',function(){b.style.transform='';});});
  all('[data-tilt]').forEach(function(c){if(!once(c,'tl'))return;c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   c.style.transform='perspective(900px) rotateY('+(x*8).toFixed(2)+'deg) rotateX('+(-y*8).toFixed(2)+'deg) translateY(-4px)';});
   c.addEventListener('mouseleave',function(){c.style.transform='';});});}
 /* drag to scroll */
 all('.drag').forEach(function(el){if(!once(el,'dg'))return;var down=false,sx=0,sl=0,pid=0;
  el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;dragMoved=false;sx=e.clientX;sl=el.scrollLeft;pid=e.pointerId;try{el.setPointerCapture(pid);}catch(err){}});
  el.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>5){dragMoved=true;el.classList.add('dragging');}el.scrollLeft=sl-dx;});
  function up(){if(!down)return;down=false;el.classList.remove('dragging');try{el.releasePointerCapture(pid);}catch(err){}setTimeout(function(){dragMoved=false;},50);}
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(ev){el.addEventListener(ev,up);});});
 /* FAQ: one open at a time */
 all('.qa').forEach(function(x){if(!once(x,'qa'))return;x.addEventListener('toggle',function(){if(!x.open)return;x.parentNode.querySelectorAll('.qa[open]').forEach(function(o){if(o!==x)o.open=false;});});});
 /* lead forms: wired by the runtime below (API + WhatsApp + validation + events) */
 ringObserve();
 if(vrows.length&&!still&&!mqRun){mqRun=true;requestAnimationFrame(mq);}
 req();
}

/* ---------- scroll-driven effects ---------- */
function frame(){ticking=false;var vh=w.innerHeight;onHead();
 leads.forEach(function(p){var r=p.getBoundingClientRect();if(!r.height)return;var n=p._w.length,prog=clamp((vh*.85-r.top)/(r.height+vh*.35),0,1),k=still?n:Math.round(prog*n);
   for(var i=0;i<n;i++)p._w[i].classList.toggle('on',i<k);});
 tracks.forEach(function(s){var t=s.querySelector('.track'),r=s.getBoundingClientRect();if(!r.height||!t)return;var max=t.scrollWidth-w.innerWidth;if(max<=0){t.style.transform='';return;}
   var p=clamp((vh-r.top)/(vh+r.height),0,1);t.style.transform='translate3d('+(-p*max).toFixed(1)+'px,0,0)';});
 pins.forEach(function(s){var r=s.getBoundingClientRect();if(!r.height)return;var rail=s.querySelector('.rail'),bar=s.querySelector('.hp-prog i');if(!rail)return;
   var p=clamp(-r.top/(r.height-vh),0,1),max=rail.scrollWidth-w.innerWidth+40;rail.style.transform='translate3d('+(-p*Math.max(0,max)).toFixed(1)+'px,0,0)';if(bar)bar.style.transform='scaleX('+p.toFixed(3)+')';});
 cards.forEach(function(c,i){var nx=cards[i+1];if(!nx||!shown(c))return;var top=parseFloat(getComputedStyle(c).top)||0,r=nx.getBoundingClientRect();
   var p=clamp(1-(r.top-top)/(vh*.85),0,1);c.style.transform='scale('+(1-p*.07).toFixed(4)+')';c.style.filter=p>0?'brightness('+(1-p*.18).toFixed(3)+')':'';});
 if(!still)pars.forEach(function(el){var r=el.getBoundingClientRect();if(!r.height)return;var off=(r.top+r.height/2-vh/2)*parseFloat(el.getAttribute('data-speed'));el.style.transform='translate3d(0,'+off.toFixed(1)+'px,0)';});
}
function req(){if(!ticking){ticking=true;requestAnimationFrame(frame);}}
w.addEventListener('scroll',function(){var y=w.scrollY;vel+=(y-prevY);prevY=y;req();},{passive:true});w.addEventListener('resize',req);

/* velocity marquee: always drifts, speeds up and skews with scroll */
var lt=performance.now(),sk=0;
function mq(now){var dt=Math.min(50,now-lt);lt=now;vel*=.9;sk+=(clamp(vel*.15,-12,12)-sk)*.12;
 vrows.forEach(function(r,i){if(!r.isConnected||!shown(r))return;var t=r.firstElementChild,half=t.scrollWidth/2;if(!half)return;var dir=+r.getAttribute('data-dir');
  xs[i]+=dir*(.05*dt+Math.abs(vel)*.08);if(xs[i]<=-half)xs[i]+=half;if(xs[i]>0)xs[i]-=half;r.style.transform='translate3d('+xs[i].toFixed(1)+'px,0,0) skewX('+(-sk*dir).toFixed(2)+'deg)';});
 requestAnimationFrame(mq);}

/* ---------- cursor ring, floating images, magnetic, tilt ---------- */
if(fine&&!still){var cr=d.createElement('div');cr.className='cring';d.body.appendChild(cr);
 var fl=d.createElement('div');fl.className='flimg';fl.innerHTML='<img alt="" width="1" height="1" data-ui decoding="async">';d.body.appendChild(fl);var flImg=fl.firstChild;
 var cx=-100,cy=-100,tx=-100,ty=-100,fx=0,fy=0;
 (function mv(){cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;fx+=(tx-fx)*.1;fy+=(ty-fy)*.1;cr.style.transform='translate3d('+cx+'px,'+cy+'px,0)';fl.style.left=fx+'px';fl.style.top=fy+'px';requestAnimationFrame(mv);})();
 d.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;var t=e.target.closest?e.target:null;if(!t)return;
   var lab=t.closest('[data-cur]');var lk=t.closest('a,button,summary,.tile,input,select');
   cr.classList.toggle('lab',!!lab);cr.textContent=lab?lab.getAttribute('data-cur'):'';cr.classList.toggle('link',!lab&&!!lk);
   var row=t.closest('.hl-row');if(row){var im=row.querySelector('img');if(im&&flImg.src!==im.src)flImg.src=im.src;fl.classList.add('on');}else fl.classList.remove('on');},{passive:true});
 d.addEventListener('mouseleave',function(){cr.classList.add('hide');});d.addEventListener('mouseenter',function(){cr.classList.remove('hide');});
}
/* hero ring follows the mouse a little */
if(fine&&!still)d.addEventListener('mousemove',function(e){var hr=d.querySelector('.h2ring');if(!hr)return;var x=e.clientX/w.innerWidth-.5,y=e.clientY/w.innerHeight-.5;hr.style.transform='translate3d('+(x*-18)+'px,'+(y*-18)+'px,0)';},{passive:true});
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(a&&dragMoved&&a.closest('.drag'))e.preventDefault();},true);

/* ---------- 3D glossy ring (WebGL, one small context per visible canvas, starts after load) ---------- */
var ringObserve=function(){};
(function(){
 var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 var FS='precision mediump float;uniform vec2 R;uniform float T;uniform vec2 M;uniform float S;'+
 'mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}'+
 'float map(vec3 p){p.yz*=rot(1.05+M.y*.5+S*.8);p.xz*=rot(T*.35+M.x*.8+S*1.6);p.xy*=rot(.4);vec2 q=vec2(length(p.xz)-1.,p.y);return length(q)-.4;}'+
 'vec3 nor(vec3 p){vec2 e=vec2(.0015,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}'+
 'void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/min(R.x,R.y);vec3 ro=vec3(0.,0.,4.7),rd=normalize(vec3(uv,-1.55));float t=2.6,h=1.;'+
 'for(int i=0;i<48;i++){h=map(ro+rd*t);if(h<.002||t>7.)break;t+=h;}'+
 'if(h>.01){gl_FragColor=vec4(0.);return;}'+
 'vec3 p=ro+rd*t,n=nor(p),rf=reflect(rd,n);float fr=pow(1.-max(dot(n,-rd),0.),3.);'+
 'float dif=max(dot(n,normalize(vec3(.5,.8,.7))),0.);'+
 'float env=smoothstep(.55,.62,fract(rf.y*1.4+rf.x*.35+.2))*.8+smoothstep(.1,.95,rf.y)*.55;'+
 'vec3 deep=vec3(.0,.24,.11),base=vec3(.03,.6,.29);'+
 'vec3 col=mix(deep,base,dif)+env*vec3(.7,1.,.82)*.5+fr*vec3(.85,1.,.9)*.75;'+
 'col+=pow(max(dot(rf,normalize(vec3(.4,.75,.55))),0.),48.)*1.2;'+
 'gl_FragColor=vec4(col,1.);}';
 var mx=0,my=0,smx=0,smy=0,vis=new Set(),t0=performance.now(),running=false,go=false;
 d.addEventListener('mousemove',function(e){mx=e.clientX/w.innerWidth-.5;my=e.clientY/w.innerHeight-.5;},{passive:true});
 function setup(c){if(c._st)return c._st;var gl=null;try{gl=c.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'low-power'});}catch(e){}
  if(!gl){c._st='no';c.classList.add('nogl');return 'no';}
  /* software GPUs (and PageSpeed's test browser) get the still image instead: raymarching on the CPU is slow */
  try{var dbg=gl.getExtension('WEBGL_debug_renderer_info');if(dbg&&/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))){c._st='no';c.classList.add('nogl');return 'no';}}catch(e){}
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}
  var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){c._st='no';c.classList.add('nogl');return 'no';}
  gl.useProgram(pr);var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  c.addEventListener('webglcontextlost',function(e){e.preventDefault();c._st=null;},false);
  c._st={gl:gl,R:gl.getUniformLocation(pr,'R'),T:gl.getUniformLocation(pr,'T'),M:gl.getUniformLocation(pr,'M'),S:gl.getUniformLocation(pr,'S')};return c._st;}
 function draw(now){smx+=(mx-smx)*.05;smy+=(my-smy)*.05;var any=false;
  vis.forEach(function(c){if(!shown(c))return;var st=setup(c);if(st==='no')return;var r=c.getBoundingClientRect(),dpr=Math.min(w.devicePixelRatio||1,fine?1.25:1),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);if(!W||!H)return;any=true;
   var gl=st.gl;if(c.width!==W||c.height!==H){c.width=W;c.height=H;}
   gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(st.R,W,H);gl.uniform1f(st.T,still?1.2:(now-t0)/1000);gl.uniform2f(st.M,smx,smy);gl.uniform1f(st.S,still?0:w.scrollY/w.innerHeight*.35);
   gl.drawArrays(gl.TRIANGLES,0,3);c.classList.add('live');});
  if(any&&!still&&!d.hidden)requestAnimationFrame(draw);else running=false;}
 function start(){if(!go||running||!vis.size)return;running=true;requestAnimationFrame(draw);}
 var rio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)vis.add(en.target);else vis.delete(en.target);});start();});
 var obsC=[];
 ringObserve=function(){d.querySelectorAll('canvas[data-ring]').forEach(function(c){if(c._ob)return;c._ob=1;rio.observe(c);obsC.push(c);});obsC=obsC.filter(function(c){if(c.isConnected)return true;try{rio.unobserve(c);}catch(e){}vis.delete(c);return false;});start();};
 function begin(){if(go)return;go=true;start();}
 if(d.readyState==='complete')setTimeout(begin,900);else w.addEventListener('load',function(){setTimeout(begin,900);});
 ['pointerdown','scroll','touchstart','mousemove'].forEach(function(ev){w.addEventListener(ev,begin,{once:true,passive:true});});
 d.addEventListener('visibilitychange',start);w.addEventListener('resize',start);w.addEventListener('vsm:route',function(){setTimeout(start,50);});
})();

w.addEventListener('vsm:route',function(){lastY=0;if(hd)hd.classList.remove('hide');init();});
init();

/* analytics: see the runtime below */
})();
/* ====================================================================
   VSM Scholars runtime: navigation, lead capture, analytics, maps
   Pages are real HTML files; this layer adds soft navigation on top,
   and falls back to plain browser navigation whenever anything fails.
   ==================================================================== */
(function(){
var d=document,w=window,C=w.VSM||(w.VSM={});
var IDS=w.VSM_IDS||{};
var WA=C.wa||'917668072336',LEAD=C.lead||'',GA=C.ga4||IDS.ga4||'',PX=C.pixel||IDS.pixel||'';
function qs(s,r){return (r||d).querySelector(s);}
function qsa(s,r){return [].slice.call((r||d).querySelectorAll(s));}
function on(t,e,f,o){t.addEventListener(e,f,o||false);}

/* ---------------- analytics (lazy, config driven) ---------------- */
var anaOn=false,q=[];
var FB={generate_lead:'Lead',form_start:'InitiateCheckout',whatsapp:'Contact',call:'Contact'};
function track(n,p){
 if(!anaOn){q.push([n,p]);if(q.length>40)q.shift();return;}
 try{if(w.gtag)w.gtag('event',n,p||{});}catch(e){}
 try{if(w.fbq&&FB[n])w.fbq('track',FB[n]);}catch(e){}
}
C.track=track;
function analytics(){
 if(anaOn)return;anaOn=true;
 if(GA){try{
  w.dataLayer=w.dataLayer||[];w.gtag=function(){w.dataLayer.push(arguments);};
  w.gtag('js',new Date());w.gtag('config',GA,{page_path:location.pathname});
  var s=d.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;d.head.appendChild(s);
 }catch(e){}}
 if(PX){try{
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(w,d,'script','https://connect.facebook.net/en_US/fbevents.js');
  w.fbq('init',PX);w.fbq('track','PageView');
 }catch(e){}}
 while(q.length){var i=q.shift();track(i[0],i[1]);}
}
if(GA||PX){
 ['pointerdown','keydown','touchstart','scroll'].forEach(function(e){on(w,e,analytics,{once:true,passive:true});});
 setTimeout(analytics,4000);
}else{anaOn=true;}

/* ---------------- campaign attribution (kept for the lead) ---------------- */
function attrib(){
 var keep=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','msclkid'],out={};
 try{
  var saved=JSON.parse(sessionStorage.getItem('vsm_attr')||'{}');
  var p=new URLSearchParams(location.search),got=false;
  keep.forEach(function(k){var v=p.get(k);if(v){saved[k]=v;got=true;}});
  if(got){saved.landing=location.pathname;saved.referrer=d.referrer||'';sessionStorage.setItem('vsm_attr',JSON.stringify(saved));}
  else if(!saved.referrer&&d.referrer&&d.referrer.indexOf(location.host)<0){saved.referrer=d.referrer;saved.landing=location.pathname;sessionStorage.setItem('vsm_attr',JSON.stringify(saved));}
  out=saved;
 }catch(e){}
 return out;
}

/* ---------------- lead forms ---------------- */
function val(f,n){var el=f.elements[n];return el&&el.value?String(el.value).trim():'';}
function note(f,text,kind){
 var el=qs('.fmsg',f);
 if(!el){el=d.createElement('p');el.className='fmsg';el.setAttribute('role','status');el.setAttribute('aria-live','polite');
  var full=qs('.full:last-of-type',f);(full||f).appendChild(el);}
 el.className='fmsg '+(kind||'');el.textContent=text;
}
function waLink(text){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(text);}
function send(f,t0){
 var name=val(f,'name'),phone=val(f,'phone'),course=val(f,'course'),batch=val(f,'batch'),bg=val(f,'bg');
 if(val(f,'company')||Date.now()-t0<1200){note(f,'Could not verify this submission. Please call us instead.','err');return;}
 if(name.replace(/[^a-zA-Zऀ-ॿ]/g,'').length<2){note(f,'Please enter your name.','err');try{f.elements.name.focus();}catch(e){}return;}
 var digits=phone.replace(/\D/g,'');
 if(digits.length<10||digits.length>13){note(f,'Please enter a 10-digit WhatsApp number.','err');try{f.elements.phone.focus();}catch(e){}return;}
 var a=attrib();
 var payload={name:name,phone:phone,course:course,batch:batch,background:bg,page:location.pathname,
  title:d.title,source:'vsmscholars.com',ts:new Date().toISOString(),
  utm_source:a.utm_source||'',utm_medium:a.utm_medium||'',utm_campaign:a.utm_campaign||'',utm_term:a.utm_term||'',
  utm_content:a.utm_content||'',gclid:a.gclid||'',fbclid:a.fbclid||'',referrer:a.referrer||'',landing:a.landing||''};
 var text='Hi VSM Scholars! I want to book a free demo class.'+
  '\nName: '+name+'\nWhatsApp: '+phone+
  (course?'\nCourse: '+course:'')+(batch?'\nBatch: '+batch:'')+(bg?'\nI am: '+bg:'')+
  '\n(from '+location.pathname+')';
 /* 1. hand the lead to the CRM endpoint without blocking the click */
 if(LEAD){try{
  w.fetch(LEAD,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true})
   .then(function(r){if(!r||!r.ok)throw 0;}).catch(function(){try{sessionStorage.setItem('vsm_lead_retry',JSON.stringify(payload));}catch(e){}});
 }catch(e){}}
 /* 2. open WhatsApp inside the same gesture, so no popup blocker can eat it */
 var opened=null;try{opened=w.open(waLink(text),'_blank','noopener');}catch(e){}
 /* remembered so the lead popup never asks again on this browser */
 try{localStorage.setItem('lead.sent','1');}catch(e){}
 track('generate_lead',{course:course||'not set',batch:batch||'not set',page:location.pathname});
 note(f,'Thanks '+name.split(' ')[0]+'. '+(opened?'WhatsApp is open with your details, just hit send.':'Tap the WhatsApp button to confirm your slot.'),'ok');
 if(!opened){var b=qs('.fmsg',f);var link=d.createElement('a');link.className='btn sm';link.href=waLink(text);link.target='_blank';link.rel='noopener';link.textContent='Open WhatsApp';if(b)b.appendChild(link);}
 try{f.reset();}catch(e){}
}
function initForms(){
 qsa('form[data-wa]').forEach(function(f){
  if(f._vsmf)return;f._vsmf=1;
  var hp=d.createElement('div');hp.className='hp';hp.setAttribute('aria-hidden','true');
  hp.innerHTML='<label>Company<input type="text" name="company" tabindex="-1" autocomplete="off"></label>';
  f.appendChild(hp);
  var t0=Date.now(),started=false;
  on(f,'input',function(){if(started)return;started=true;track('form_start',{page:location.pathname});},{passive:true});
  on(f,'submit',function(e){e.preventDefault();try{send(f,t0);}catch(err){note(f,'Something went wrong. Please WhatsApp us on +91 76680 72336.','err');}});
 });
}

/* ---------------- click tracking + WhatsApp context ---------------- */
on(d,'click',function(e){
 var a=e.target.closest&&e.target.closest('a,button[data-ev]');if(!a)return;
 var h=a.getAttribute('href')||'',ev=a.getAttribute('data-ev');
 if(ev){track(ev,{page:location.pathname});return;}
 if(/^tel:/i.test(h)){track('call',{page:location.pathname});return;}
 if(/^mailto:/i.test(h)){track('email',{page:location.pathname});return;}
 if(/wa\.me|api\.whatsapp/i.test(h)){
  if(h.indexOf('text=')<0){
   var t='Hi VSM Scholars! I came from '+location.origin+location.pathname+' and I want to know about the courses and the free demo class.';
   a.setAttribute('href',waLink(t));
  }
  track('whatsapp',{page:location.pathname});return;}
 if(/google\.[a-z.]+\/maps|share\.google|maps\.app/i.test(h)){track('directions',{page:location.pathname});return;}
 if(a.host&&a.host!==location.host)track('outbound_click',{url:h});
},true);

/* ---------------- Google Maps facade (saves ~1MB until asked) ---------------- */
function initMap(){
 qsa('[data-map]').forEach(function(box){
  if(box._vsmm)return;box._vsmm=1;
  function load(){
   if(box._on)return;box._on=1;
   var f=d.createElement('iframe');
   f.src=box.getAttribute('data-map');f.title='VSM Scholars on Google Maps';f.loading='lazy';
   f.setAttribute('referrerpolicy','no-referrer-when-downgrade');
   f.setAttribute('allowfullscreen','');box.textContent='';box.appendChild(f);box.classList.add('on');
   track('map_load',{page:location.pathname});
  }
  on(box,'click',load);
  on(box,'keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();load();}});
 });
}

/* ---------------- stability: never leave the page blank ---------------- */
on(w,'error',function(e){
 d.documentElement.classList.add('ready');
 track('exception',{description:(e&&e.message||'error')+' @ '+(e&&e.filename||'')+':'+(e&&e.lineno||0),fatal:false});
});
on(w,'unhandledrejection',function(){d.documentElement.classList.add('ready');});

function boot(){initForms();initMap();}
on(w,'vsm:route',boot);
boot();

/* ---------------- Astro view transitions ---------------- */
var firstPaint=true;
d.addEventListener('astro:page-load',function(){
 /* the loader belongs to the very first paint only */
 var l=d.querySelector('.loader');
 if(l&&!firstPaint&&l.className.indexOf('gone')<0)l.className='loader gone';
 firstPaint=false;
 d.documentElement.classList.add('ready');
 w.dispatchEvent(new Event('vsm:route'));
 track('page_view',{page_path:location.pathname,page_title:d.title,page_location:location.href});

 /* Scroll depth. Without it every page looks equally successful in GA: a
    bounce and a full read are both one page_view. Quarters are enough to
    tell 'nobody got past the hero' from 'they read it and still did not
    enquire', which are different problems with different fixes. */
 (function(){
  var marks=[25,50,75,90], hit={}, pending=false;
  addEventListener('scroll',function(){
   if(pending)return; pending=true;
   requestAnimationFrame(function(){
    pending=false;
    var h=d.documentElement;
    var p=Math.round(((h.scrollTop+innerHeight)/Math.max(h.scrollHeight,1))*100);
    for(var k=0;k<marks.length;k++){
     var m=marks[k];
     if(p>=m&&!hit[m]){hit[m]=1;track('scroll_depth',{percent:m,page:location.pathname});}
    }
   });
  },{passive:true});
 })();
});
d.addEventListener('astro:before-swap',function(){
 var menu=d.querySelector('.menu');
 if(menu&&menu.classList.contains('open')){menu.classList.remove('open');d.body.style.overflow='';}
});
})();
