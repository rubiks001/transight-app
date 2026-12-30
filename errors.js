// The 27 error, offline and lost pages, from the brand motion sheet by Rubiks. Needs #stage, #picks and the buttons in animations.html.
import { FOUR, blink, cl, gaze, io, mix, path, rig, scenes, seg, still, word } from './eye.js';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion: reduce)'),GL=['A','あ','ع','अ','文'];
const rest=p=>({x:p.x,y:p.y,h:44*p.blink});
const rb='<div class="rb"><img class="rc" src="img/rubiks.png" alt=""><img class="rw" src="img/rubiks-white.png" alt="">MADE BY RUBIKS</div>';
const svgIn=(host,box,label,html='')=>{host.innerHTML=`<svg viewBox="${box}" role="img" aria-label="${label}">${html}</svg>`;return host.firstChild};
const bars=(a)=>a.map((H,i)=>`<rect class="mi" x="${60+i*18}" y="${100-H/2}" width="9" height="${H}" rx="4.5"/>`).join('');
/* one mark that plays a moment when asked: go(seconds, fn) */
function actor(host,rest,label){const v=svgIn(host,'-10 -10 220 220',label),r=rig(v);let t=0,a=null,at=0;return{v,go(T,f){a={T,f};at=0},frame(d){t+=calm.matches?0:d;if(a){at+=d;if(at>=a.T)a=null}r(a?a.f(at):rest(t,d))}}}
const nap=t=>({h:3+2*Math.sin(t*1.6),y:8,op:.75});
const wake=t=>({h:path(t,[[0,4],[.2,44],[1.3,44],[1.7,4]]),x:path(t,[[0,0],[.35,-26],[.7,26],[1.1,0]]),y:0});

const LANG=[['en','This page got lost in translation.'],['fr','Cette page s’est perdue dans la traduction.'],['es','Esta página se perdió en la traducción.'],['ja','このページは翻訳の途中で迷子になりました。'],['ar','ضاعت هذه الصفحة في الترجمة.'],['hi','यह पेज अनुवाद में कहीं खो गया।'],['pt','Esta página se perdeu na tradução.']];

const pages=[
['Website',[
 {k:'404',n:'Page not found',play:1,c:1,g:'white',t:LANG[0][1],b:'The link may be old, or the address has a typo.',a:'Go home',m(h,api){
   const v=svgIn(h,'0 0 520 200','404, with the Transight eye as the zero',`<path d="${FOUR}" style="fill:var(--w1)"/><g transform="translate(160 0)"></g><path d="${FOUR}" transform="translate(370 0)" style="fill:var(--w1)"/>`),r=rig(v.querySelector('g')),z=gaze(v,200);let i=0,b=9;
   api.add('Say it in another language',()=>{i=(i+1)%LANG.length;b=0;setTimeout(()=>{api.h.textContent=LANG[i][1];api.h.lang=LANG[i][0];api.h.dir=LANG[i][0]==='ar'?'rtl':'ltr'},130)});
   return d=>{b+=d;const p=z(d);r({...p,h:44*Math.min(p.blink,blink(b,0))})}}},
 {k:'404',n:'Lights out',play:1,c:1,g:'night',dark:1,t:'It’s dark in here.',b:'This page doesn’t exist. Move the light around and find the way home.',a:'Turn the lights on',own:1,m(h,api){
   const v=svgIn(h,'-10 -10 220 220','Transight eye looking where the light points'),r=rig(v),z=gaze(v,200),el=document.createElement('div');el.className='hid';
   el.innerHTML=[['Translate',14,24],['Camera',84,20],['Manga',12,62],['History',88,66],['Home',76,88],['Help',26,88]].map(([n,x,y])=>`<button style="left:${x}%;top:${y}%">${n}</button>`).join('');
   api.scr.prepend(el);let t=0,mv=false,big=0,on=false;
   const at=(x,y)=>{el.style.setProperty('--x',x+'px');el.style.setProperty('--y',y+'px')};
   const go=e=>{const q=api.scr.getBoundingClientRect();mv=true;if(!on)at(e.clientX-q.x,e.clientY-q.y)};
   api.scr.addEventListener('pointermove',go);api.scr.addEventListener('pointerdown',go);
   const lit=m=>{on=true;api.say(m);api.pri.disabled=true};
   el.querySelectorAll('button').forEach(b=>{b.onfocus=()=>{mv=true;if(!on)at(b.offsetLeft,b.offsetTop)};b.onclick=()=>b.textContent==='Home'?lit('You found the way home.'):api.say(b.textContent+' is that way. Keep looking for Home.')});
   api.pri.onclick=()=>lit('Lights on. Home is at the bottom right.');
   return d=>{t+=d;const W=api.scr.clientWidth,H=api.scr.clientHeight;if(!mv&&!calm.matches)at(W*(.5+.36*Math.sin(t*.7)),H*(.55+.33*Math.sin(t*1.1)));if(on)big=Math.min(1,big+d*1.4);
     el.style.setProperty('--r',mix(Math.min(120,W*.24),W+H,io(big))+'px');r(rest(z(d)))}}},
 {k:'400',n:'Jumbled link',play:1,c:1,g:'white',t:'This link is jumbled.',b:'Tap two letters to swap them and spell the missing word.',a:'Go home',m(h,api){
   const box=document.createElement('div');h.before(box);const A=actor(h,(t,d)=>won?rest(z(d)):scenes.nomatch.f(t%2.8),'Transight eye'),z=gaze(A.v,200);let won=false,w=[...'HISTG'],pk=-1;
   const l=document.createElement('div');l.className='ltrs';h.append(l);A.v.style.maxHeight='170px';box.remove();
   const draw=()=>{l.innerHTML=w.map((c,i)=>`<button aria-label="Letter ${c}, place ${i+1}" aria-pressed="${pk===i}" ${won?'disabled':''}>${c}</button>`).join('');[...l.children].forEach((b,i)=>b.onclick=()=>{if(pk<0||pk===i)pk=pk===i?-1:i;else{[w[pk],w[i]]=[w[i],w[pk]];pk=-1;if(w.join('')==='SIGHT'){won=true;A.go(2.1,scenes.done.f);api.say('Sight. That’s the one.')}}draw();if(!won)l.children[i].focus()})};
   draw();return A.frame}},
 {k:'401',n:'Signed out',g:'purple',t:'You were away, so you’re signed out.',b:'Sign in again and carry on where you stopped.',a:'Sign in',o:'Opens the sign-in page.',f:nap,s:0},
 {k:'403',n:'Private page',play:1,g:'night',t:'This page is private.',b:'You need permission from its owner to see it.',a:'Knock',own:1,m(h,api){
   const key=(x,h1)=>({r:0,h:h1,inn:`<g transform="translate(${x} 0)"><circle class="mi" cx="100" cy="100" r="30"/><path d="M100 84a9 9 0 0 1 5 16.500l4 15.500h-18l4-15.500a9 9 0 0 1 5-16.500Z" style="fill:var(--g)"/></g>`});
   const A=actor(h,()=>({r:0,h:0,out:'<path d="M100 84a10 10 0 0 1 6 18l5 20h-22l5-20a10 10 0 0 1 6-18Z" fill="#fff"/>'}),'A shut Transight eye with a keyhole');let n=0;
   api.pri.onclick=()=>{A.go(2,t=>key(path(t,[[0,0],[.4,-24],[.8,-24],[1.2,24],[1.6,0]]),path(t,[[0,0],[.35,24],[1.6,24],[1.95,0]])));api.say(['Who is it?','Still private.','Nice try. Ask the owner.'][Math.min(n++,2)])};
   api.add('Ask for access',()=>api.say('Sends the owner a request.'));return A.frame}},
 {k:'408',n:'Took too long',g:'white',t:'That took too long.',b:'The page didn’t answer in time. It usually works on the second try.',a:'Try again',o:'Reloads the page.',T:4,s:.6,f:t=>({r:36,inn:`<path d="M100 100V78" stroke-width="7" stroke-linecap="round" style="stroke:var(--g)" transform="rotate(${t*90} 100 100)"/><path d="M100 100H114" stroke-width="7" stroke-linecap="round" style="stroke:var(--g)" transform="rotate(${t*90/4+30*0} 100 100)"/>`,h:44*blink(t,3.68)})},
 {k:'410',n:'Gone for good',g:'white',t:'This page is gone for good.',b:'It was removed and it isn’t coming back. The rest of Transight is still here.',a:'Go home',T:5,s:1,f:t=>({h:path(t,[[0,44],[1.4,44],[2.4,0],[4.2,0],[4.7,44]]),op:path(t,[[0,1],[2.4,1],[3,.25],[4.1,.25],[4.6,1]]),y:path(t,[[0,0],[1.2,10],[4,10],[4.6,0]])})},
 {k:'413',n:'File too big',g:'white',t:'That file is too big.',b:'Try a smaller file, or split it into parts.',a:'Choose another file',o:'Opens the file picker.',T:3.4,s:1.5,f:t=>{const k=seg(t,.3,1.4,io)-seg(t,2.5,3,io);return{r:28+34*k,h:44+16*k,x:k>.95?2.5*Math.sin(t*50):0}}},
 {k:'415',n:'Unknown file',g:'white',t:'Transight can’t open this kind of file.',b:'Send a photo, a document or plain text instead.',a:'Choose another file',o:'Opens the file picker.',T:3,s:1,f:t=>({r:35,g:'?',h:44*blink(t,2.4),x:path(t,[[0,0],[.5,-14],[1.1,-14],[1.6,14],[2.1,14],[2.4,0]])})},
 {k:'429',n:'Too many tries',play:1,g:'purple',t:'Slow down a little.',b:'You’ve asked for a lot in a short time. Give it a few seconds.',a:'Try again',own:1,m(h,api){
   const v=svgIn(h,'-30 -30 260 260','Countdown inside the Transight eye'),r=rig(v);let left=10;const again=()=>{left=10;api.pri.disabled=true;api.say('')};
   api.pri.onclick=()=>{api.say('Trying again.');setTimeout(()=>{if(api.scr.isConnected)again()},1200)};again();
   return d=>{left=Math.max(0,left-d);const n=Math.ceil(left);if(left===0&&api.pri.disabled){api.pri.disabled=false;api.pri.textContent='Try again'}else if(left>0)api.pri.textContent=`Try again in ${n} s`;
     r({r:35,g:n?String(n):'✓',h:44*(n<10&&!calm.matches?blink(n-left,0,.3):1),out:`<circle cx="100" cy="100" r="123" class="ln" stroke-width="7" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-left/10).toFixed(3)}" transform="rotate(-90 100 100)"/>`})}}},
 {k:'451',n:'Not in your country',g:'night',t:'This can’t be shown where you are.',b:'Local rules mean this page can’t open in your country.',a:'Go home',T:4,s:.6,f:t=>{let e='';for(let i=0;i<4;i++){const c=Math.cos((t/4+i/4)*Math.PI);e+=`<path d="M100 65A${Math.abs(35*c).toFixed(1)} 35 0 0 ${c>0?1:0} 100 135"/>`}return{r:35,inn:`<g fill="none" stroke-width="4" style="stroke:var(--g)">${e}<path d="M65 100H135"/></g>`,h:44*blink(t,3.6)}}},
 {k:'500',n:'Something broke',play:1,g:'white',t:'It made itself dizzy.',b:'Something broke here, not on your side. Tap the eye to help it settle.',a:'Try again',o:'Reloads the page.',m(h,api){
   const v=svgIn(h,'-10 -10 220 220','A dizzy Transight eye. Tap it to steady it'),r=rig(v),z=gaze(v,200);let A=1,to=1,t=0;v.classList.add('poke');
   const hit=()=>{to=Math.max(0,to-.34);if(to<.05)to=0;api.say(to?['Better.','Nearly there.'][to>.5?0:1]:'Steady. Thank you.')};v.onclick=hit;api.add('Steady the eye',hit);
   return d=>{t+=calm.matches?0:d;A+=(to-A)*Math.min(1,d*4);const p=z(d),a=t*7;const q=A<.03?p:{x:30*A*Math.cos(a),y:12*A*Math.sin(a)};
     v.style.rotate=(6*A*Math.sin(t*3))+'deg';r({...q,h:44-6*A,inn:A<.03?'':`<path transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${(t*260)%360} 100 100)" fill="none" stroke-width="5" stroke-linecap="round" style="stroke:var(--g)" opacity="${Math.min(1,A*1.5)}" d="M100 100c4-6 12 0 8 8s-20 6-20-6 14-22 26-12"/>`})}}},
 {k:'503',n:'Maintenance',g:'purple',t:'It’s having its eye tested.',b:'Transight is closed for a short check-up. Please come back soon.',a:'Check again',o:'Reloads the page.',m(h){
   h.innerHTML='<div class="chart">'+[['A',64],['あ ع',44],['文 अ Ж',32],['한 Ñ Ω ß',24],['S I G H T',17]].map(([x,s])=>`<div style="font-size:${s/16}em">${x}</div>`).join('')+'</div>';
   const e=document.createElement('div');h.prepend(e);h.style.gap='14px';const v=svgIn(e,'0 0 200 200','Transight eye reading an eye chart');e.style.width='110px';const r=rig(v),k=[...h.querySelectorAll('.chart div')];let t=0;
   return d=>{t+=calm.matches?0:d;const n=Math.floor(t/1.1)%5;k.forEach((x,i)=>x.classList.toggle('on',i===n));r({y:14,x:14*Math.sin(t*3),h:44-n*5})}}},
 {k:'504',n:'Server is quiet',g:'white',t:'It called, but nobody answered.',b:'Another part of Transight didn’t reply. Give it a minute.',a:'Try again',o:'Reloads the page.',T:3,s:.9,f:t=>{const n=Math.floor(t/.6)%5;return{r:0,inn:[0,1,2].map(i=>`<circle class="mi" cx="${72+i*28}" cy="100" r="${n>i&&n<4?10:5}"/>`).join(''),h:44*blink(t,2.7)}}}
]],
['Connection',[
 {k:'Offline',n:'No internet',play:1,g:'night',t:'You’re offline, so it fell asleep.',b:'Phrases and language packs you saved still work. Tap the eye to wake it.',a:'Open saved phrases',o:'Opens what is saved on the device.',m(h,api){
   const A=actor(h,nap,'A sleeping Transight eye. Tap to wake it');A.v.classList.add('poke');let n=0;const hit=()=>{A.go(1.7,wake);api.say(['Huh? Still no internet.','Still nothing.','Check your Wi-Fi?','It’s trying to sleep.','Fine. Try the word game.'][Math.min(n++,4)])};A.v.onclick=hit;api.add('Wake it up',hit);return A.frame}},
 {k:'Offline',n:'Word game',play:1,g:'white',t:'No internet? Match some words.',b:'Tap a word, then tap what it means.',a:'Start again',own:1,m(h,api){
   const P=[['Hello','こんにちは','ja'],['Thank you','Merci','fr'],['Water','Agua','es'],['Friend','दोस्त','hi']],A=document.createElement('div');A.className='pairs';h.append(A);let sel=null,ok=0;
   const mk=()=>{ok=0;sel=null;api.say('');const R=[...P].sort(()=>Math.random()-.5);A.innerHTML=P.map((p,i)=>`<button data-w="${p[0]}" data-s="0">${p[0]}</button><button data-w="${R[i][0]}" data-s="1" lang="${R[i][2]}">${R[i][1]}</button>`).join('');
     A.querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed','false');b.onclick=()=>{const prev=sel;if(prev)prev.setAttribute('aria-pressed','false');
       if(!prev||prev.dataset.s===b.dataset.s){sel=prev===b?null:b;if(sel)b.setAttribute('aria-pressed','true');return}
       sel=null;if(prev.dataset.w===b.dataset.w){for(const x of[prev,b]){x.className='ok';x.disabled=true}ok++;api.say(ok===4?'All four. You didn’t need the internet.':`${ok} of 4`)}else api.say('Not that one. Try again.')}})};
   mk();api.pri.onclick=mk;return()=>{}}},
 {k:'Lost',n:'Reconnect',play:1,g:'white',t:'The connection dropped.',b:'Drag the two halves together to bring it back.',a:'Join them for me',own:1,m(h,api){
   const v=svgIn(h,'-60 -40 320 280','Two halves of the Transight logo, pulled apart'),g=v.appendChild(document.createElementNS('http://www.w3.org/2000/svg','g')),r=rig(g),t0=g.querySelector('.mt'),b0=g.querySelector('.mb');
   let a={x:-48,y:-22},b={x:46,y:26},joined=false,jt=0,drag=null,t=0,auto=false;t0.classList.add('grab');b0.classList.add('grab');
   const pt=e=>{const m=v.getScreenCTM();return{x:(e.clientX-m.e)/m.a,y:(e.clientY-m.f)/m.d}};
   for(const[el,o]of[[t0,()=>a],[b0,()=>b]]){el.onpointerdown=e=>{if(joined)return;const p=pt(e),q=o();drag={q,dx:p.x-q.x,dy:p.y-q.y};el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(!drag)return;const p=pt(e);drag.q.x=Math.max(-60,Math.min(60,p.x-drag.dx));drag.q.y=Math.max(-40,Math.min(40,p.y-drag.dy))};el.onpointerup=el.onpointercancel=()=>{drag=null}}
   const reset=()=>{a.x=-48;a.y=-22;b.x=46;b.y=26;joined=auto=false;jt=0;api.pri.textContent='Join them for me';api.say('')};
   api.pri.onclick=()=>{if(joined)reset();else auto=true};
   return d=>{t+=calm.matches?0:d;if(auto&&!joined){const k=Math.min(1,d*5);for(const q of[a,b]){q.x-=q.x*k;q.y-=q.y*k}}
     if(!joined&&Math.hypot(a.x-b.x,a.y-b.y)<16){joined=true;drag=null;api.say('You’re back online.');api.pri.textContent='Pull them apart'}
     if(joined){jt+=d;const k=Math.min(1,d*12);for(const q of[a,b]){q.x-=q.x*k;q.y-=q.y*k}}
     const w=joined||drag||auto?0:2.5*Math.sin(t*2);r({h:joined?44*seg(jt,.25,.7)*blink(jt,1.3):0,r:28*seg(jt,.4,.8)});
     t0.setAttribute('transform',`translate(${a.x} ${a.y+w})`);b0.setAttribute('transform',`translate(${b.x} ${b.y-w})`)}}},
 {k:'Slow',n:'Slow connection',g:'white',t:'Still reading. Your internet is slow.',b:'You can wait, or switch to text only and it will load sooner.',a:'Use text only',o:'Loads the page without pictures.',T:7,s:1,f:t=>({x:path(t,[[0,-28],[6,28],[6.6,28],[6.9,-28]],x=>x),h:(38-14*seg(t,1,5,x=>x)+14*seg(t,5.6,6))*blink(t,6.55),y:3})}
]],
['In the app',[
 {k:'Language',n:'Not supported yet',play:1,g:'purple',t:'Transight can’t read this language yet.',b:'Ask for it, so it gets worked on.',a:'Ask for this language',own:1,m(h,api){const G=['?','Ω','?','Ж','?','한'];const A=actor(h,t=>{const k=Math.floor((t+.13)%6);return{r:35,g:G[k],h:44*Math.min(blink(t%1,.87),blink(t%1+1,.87))}},'Transight eye trying different scripts');api.pri.onclick=()=>{A.go(2.1,scenes.done.f);api.pri.disabled=true;api.pri.textContent='Asked';api.say('Noted. Thank you.')};return A.frame}},
 {k:'Translate',n:'Translation failed',g:'white',t:'The meaning got lost halfway.',b:'Your text is safe. Try again, or send a shorter part.',a:'Translate again',o:'Sends the same text again.',T:3.2,s:2,f:t=>{const n=Math.floor(t/.14);return{r:35,g:t<1.7?GL[n%5]:'…',x:t<1.7?3*Math.sin(t*45):0,h:44*blink(t,1.55)*blink(t,2.9)}}},
 {k:'Camera',n:'Blurry photo',play:1,g:'white',t:'Too blurry to read.',b:'Move the slider until the sign is sharp.',a:'Take another photo',o:'Opens the camera.',m(h,api){
   h.innerHTML='<div class="photo"><span lang="ja">出口</span></div>';const s=h.querySelector('span'),l=document.createElement('label');l.className='rng';l.innerHTML='Focus<input id="focus" type="range" min="0" max="100" value="8">';api.act.before(l);const i=l.querySelector('input');
   const go=()=>{const o=Math.abs(i.value-68),ok=o<5;s.style.filter=`blur(${ok?0:(o/4).toFixed(1)}px)`;api.h.textContent=ok?'Exit. Now it’s clear.':'Too blurry to read.';api.say(ok?'出口 means exit in Japanese.':'')};i.oninput=go;go();return()=>{}}},
 {k:'Camera',n:'Camera is off',g:'night',t:'It can’t see anything.',b:'Allow the camera in your settings to read signs, menus and pages.',a:'Open settings',o:'Opens the device settings.',T:3.4,s:.5,f:t=>({h:path(t,[[0,0],[1.6,0],[1.9,9],[2.6,9],[2.9,0]]),x:path(t,[[0,0],[1.9,-16],[2.5,16]]),out:'<path class="ln" stroke-width="8" d="M-22 14V-10Q-22 -22 -10 -22H14M186 -22H210Q222 -22 222 -10V14M222 186V210Q222 222 210 222H186M14 222H-10Q-22 222 -22 210V186"/>'})},
 {k:'Voice',n:'Microphone is off',g:'purple',t:'It can’t hear you.',b:'Allow the microphone to translate what you say.',a:'Open settings',o:'Opens the device settings.',T:3,s:1,f:t=>({r:0,inn:bars([9,9,9,9,9])+`<path class="ln" stroke-width="9" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-seg(t,.3,.7)+seg(t,2.5,2.8)}" d="M66 124L134 76"/>`})},
 {k:'Voice',n:'Too noisy',g:'white',t:'Sorry, say that again?',b:'It was too noisy to catch. Move closer and speak a little slower.',a:'Try again',o:'Starts listening again.',T:2,s:.3,f:t=>({r:0,inn:bars([0,1,2,3,4].map(i=>12+30*Math.abs(Math.sin(t*Math.PI*[9,13,8,14,10][i]+i))))})},
 {k:'Search',n:'No results',g:'white',t:'It looked everywhere.',b:'Nothing matches that. Check the spelling, or search in another language.',a:'Clear search',o:'Empties the search box.',T:2.8,s:.5,f:scenes.nomatch.f},
 {k:'Storage',n:'Phone is full',g:'white',t:'There’s no room for this language.',b:'Delete a language pack you don’t use, then download this one.',a:'Manage languages',o:'Opens your downloaded languages.',T:3.6,s:2,f:t=>{const k=seg(t,.2,2,x=>x)-seg(t,3.1,3.5);return{r:0,inn:[0,1,2,3].map(i=>`<rect class="mi" x="62" y="${125-i*17}" width="76" height="12" rx="6" opacity="${cl(k*4-i)}"/>`).join(''),x:0,h:44+(t>2&&t<2.5?3*Math.sin(t*50):0)}}},
 {k:'Update',n:'Old version',g:'purple',t:'This version is out of date.',b:'Update Transight to keep translating.',a:'Update now',o:'Opens the app store.',T:2,s:.4,f:t=>({r:35,inn:`<path transform="translate(0 ${path(t,[[0,30],[.5,0],[1.3,0],[1.8,-60]]).toFixed(1)})" d="M100 116V86M87 98L100 85L113 98" fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--g)"/>`})}
]]];
const all=pages.flatMap(p=>p[1]),stage=$('stage');let cur=0,frame=()=>{},stSeen=false;
$('picks').innerHTML=pages.map(([g,l])=>`<h3 class="gr">${g}</h3><div class="pick">${l.map(p=>`<button data-p="${all.indexOf(p)}" aria-pressed="false"><span>${/^\d/.test(p.k)?p.k+' ':''}${p.n}</span>${p.play?'<i>Play</i>':''}</button>`).join('')}</div>`).join('');
const headLogo=`<svg viewBox="10 10 634 180" role="img" aria-label="Transight">${still()}<g transform="translate(212 58)">${word}</g></svg>`;
function open(i){cur=(i+all.length)%all.length;const p=all[cur];
  stage.innerHTML=`<div class="scr g ${p.g}${p.dark?' dark':''}"><div class="sh">${headLogo}</div><div class="sm${p.c?' c':''}"><div class="art"></div><div class="txt"><p class="code">${/^\d/.test(p.k)?'Error '+p.k:p.k}</p><h3>${p.t}</h3><p class="b">${p.b}</p><div class="act"><button class="pri">${p.a}</button></div><p class="say" aria-live="polite"></p></div></div><div class="sf">${rb}</div></div>`;
  const q=s=>stage.querySelector(s),api={scr:q('.scr'),h:q('h3'),act:q('.act'),pri:q('.pri'),say:t=>{q('.say').textContent=t},add(n,f){const b=document.createElement('button');b.textContent=n;b.onclick=f;q('.act').append(b)}};
  api.pri.onclick=()=>api.say(p.o||'Opens the home page.');
  if(p.m)frame=p.m(q('.art'),api);else{const r=rig(svgIn(q('.art'),'-30 -30 260 260',p.n+' animation'));let t=calm.matches?p.s:0;frame=d=>{if(!calm.matches)t+=d;r(p.f(p.T?t%p.T:t))}}
  frame(0);$('now').textContent=`${cur+1} of ${all.length}: ${p.n}`;
  document.querySelectorAll('.pick button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p===cur))}
document.querySelectorAll('.pick button').forEach(b=>b.onclick=()=>{open(+b.dataset.p);stage.scrollIntoView({block:'center',behavior:calm.matches?'auto':'smooth'})});
$('prev').onclick=()=>open(cur-1);$('next').onclick=()=>open(cur+1);
const dev=ph=>{stage.classList.toggle('ph',ph);$('dPh').setAttribute('aria-pressed',ph);$('dDesk').setAttribute('aria-pressed',!ph)};$('dPh').onclick=()=>dev(true);$('dDesk').onclick=()=>dev(false);
const full=on=>{stage.classList.toggle('full',on);document.documentElement.style.overflow=on?'hidden':'';const x=$('shut');if(on&&!x){const b=document.createElement('button');b.id='shut';b.textContent='Close';b.onclick=()=>full(false);stage.after(b);b.focus()}else if(!on&&x){x.remove();$('big').focus()}};
$('big').onclick=()=>full(true);addEventListener('keydown',e=>{if(e.key==='Escape'&&$('shut'))full(false)});
const stageWatch=new IntersectionObserver(e=>{stSeen=e[0].isIntersecting});stageWatch.observe(stage);
let last=0;
requestAnimationFrame(function tick(now){const d=Math.min(.05,(now-last)/1000||0);last=now;if(stSeen)frame(d);requestAnimationFrame(tick)});
open(0);
