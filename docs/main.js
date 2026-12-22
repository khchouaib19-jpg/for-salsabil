(() => {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=Air.calm,body=document.body,stage=$('#stage'),letter=$('#letter'),finale=$('#finale'),env=$('#env'),card=$('#card'),hello=$('#hello');
Art.fill();
let run=0;                                             // each replay gets a new id, so old timers stop
const wait=ms=>new Promise(r=>setTimeout(r,calm?Math.min(ms,ms*.45):ms));
const phase=p=>stage.dataset.phase=p;

/* Headline: whole words, because Arabic letters must stay joined */
function shout(el){el.innerHTML=['أحبك','يا ابنتي','سلسبيل'].map((l,n)=>`<span class="ln" aria-hidden="true"><b style="--i:${n*5}">${l}</b></span>`).join('')+`<b class="em" style="--i:16" aria-hidden="true">${Art.art.heart}</b>`;}
shout($('#shout1'));shout($('#shout2'));

async function say(el,text,id){el.classList.remove('on');await wait(el.textContent?600:60);if(id!==run)return false;el.innerHTML=text.split(' ').map((w,k)=>`<i style="--k:${k*7}">${w}</i>`).join(' ');void el.offsetWidth;el.classList.add('on');return true;}

/* Four lace-edged flaps cover the screen like a closed envelope, then part */
function doors(){const W=innerWidth,H=innerHeight,cx=W/2,cy=H/2,o=26;
  const lace=(x1,y1,x2,y2)=>{const n=Math.max(6,Math.round(Math.hypot(x2-x1,y2-y1)/34)),r=(Math.hypot(x2-x1,y2-y1)/n/2).toFixed(1);let d='';for(let i=1;i<=n;i++)d+=`A${r} ${r} 0 0 1 ${(x1+(x2-x1)*i/n).toFixed(1)} ${(y1+(y2-y1)*i/n).toFixed(1)}`;return d;};
  const P={left:`M-40 ${H+40}L-40 -40${lace(-40,-40,cx+o,cy)}${lace(cx+o,cy,-40,H+40)}Z`,right:`M${W+40} -40L${W+40} ${H+40}${lace(W+40,H+40,cx-o,cy)}${lace(cx-o,cy,W+40,-40)}Z`,
    bottom:`M${W+40} ${H+20}L-40 ${H+20}${lace(-40,H+20,cx,cy-o)}${lace(cx,cy-o,W+40,H+20)}Z`,top:`M-40 -20L${W+40} -20${lace(W+40,-20,cx,cy+o)}${lace(cx,cy+o,-40,-20)}Z`};
  for(const k in P)$('.door.d-'+k+' b').style.clipPath=`path('${P[k]}')`;}
/* Scene 1 */
async function intro(){const id=++run;
  body.dataset.scene='stage';scrollTo(0,0);Air.density(1);
  stage.classList.remove('leaving');stage.hidden=false;env.className='env';card.className='card';card.style.transform='';
  $$('#l1,#l2,#shout1,#toletter').forEach(e=>e.classList.remove('on','gone'));$('#open').disabled=false;$('#toletter').disabled=true;
  hello.classList.remove('on');hello.textContent='';finReset();
  $$('.sheet,.para,.divider').forEach(e=>e.classList.remove('seen'));
  doors();phase('wait');await wait(1300);if(id!==run)return;
  phase('intro');await wait(1700);if(!await say(hello,'شيء جميل ينتظرك...',id))return;
  await wait(3000);if(!await say(hello,'إلى ابنتي سلسبيل ❤️',id))return;
  await wait(2300);if(id!==run)return;phase('envelope');}

/* Scene 2 and 3 */
async function open(){const id=run;$('#open').disabled=true;if(song.ready&&!song.touched)A.play().catch(()=>{});
  const r=env.getBoundingClientRect();Air.burst(r.left+r.width/2,r.top+r.height/2,14);
  phase('opening');hello.classList.remove('on');
  env.classList.add('untie');await wait(900);if(id!==run)return;
  env.classList.add('unseal');await wait(750);if(id!==run)return;
  env.classList.add('flap');await wait(1000);if(id!==run)return;
  env.classList.add('rise');await wait(1300);if(id!==run)return;
  // hand over from the little note to the real card, starting exactly where the note is
  const n=$('.note').getBoundingClientRect(),z=$('#cardzone').getBoundingClientRect(),w=card.offsetWidth,h=card.offsetHeight,
    cx=z.left+card.offsetLeft+w/2,cy=z.top+card.offsetTop+h*.75,k=n.width/w;
  card.style.transition='none';card.style.transform=`translate(${n.left+n.width/2-cx}px,${n.top+w*k*(h/2/w)/2-cy}px) scale(${k})`;
  phase('card');void card.offsetWidth;card.style.transition='';card.style.transform='';
  await wait(1250);if(id!==run)return;
  card.classList.add('unfold');await wait(1300);if(id!==run)return;
  $('#cardzone').classList.add('hi');$('#l1').classList.add('on');await wait(2000);if(id!==run)return;
  $('#l2').classList.add('on');await wait(2500);if(id!==run)return;
  $('#l1').classList.add('gone');$('#l2').classList.add('gone');await wait(700);if(id!==run)return;
  $('#shout1').classList.add('on');const c=card.getBoundingClientRect();
  await wait(500);for(let i=0;i<3;i++){if(id!==run)return;Air.burst(c.left+c.width*(.2+.3*i),c.top+c.height*.4,12);await wait(300);}
  await wait(700);if(id!==run)return;$('#toletter').disabled=false;$('#toletter').classList.add('on');}

/* The letter */
async function toLetter(){stage.classList.add('leaving');await wait(750);stage.hidden=true;$('#cardzone').classList.remove('hi');
  body.dataset.scene='letter';Air.density(.6);scrollTo({top:0,behavior:'instant'});$('#letter-title').focus({preventScroll:true});progress();}
function again(){$$('.sheet,.para,.divider').forEach(e=>e.classList.remove('seen'));
  body.classList.add('turn');setTimeout(()=>{scrollTo({top:0,behavior:'instant'});$('#letter-title').focus({preventScroll:true});finReset();
    $$('.sheet,.para,.divider').forEach(e=>{io.unobserve(e);io.observe(e);});body.classList.remove('turn');},calm?50:500);}
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&body.dataset.scene==='letter'&&e.target.classList.add('seen')),{rootMargin:'0px 0px -8% 0px',threshold:.01});
$$('.sheet,.para,.divider').forEach(e=>io.observe(e));
const bar=$('#progress');
function progress(){if(body.dataset.scene!=='letter')return;const max=letter.offsetTop+letter.offsetHeight-innerHeight,p=Math.max(0,Math.min(1,scrollY/max));
  bar.style.setProperty('--p',p.toFixed(4));bar.setAttribute('aria-valuenow',Math.round(p*100));
  if(finale.getBoundingClientRect().top<innerHeight*.5)playFinale();}
let ticking=false;addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{ticking=false;progress();});}},{passive:true});addEventListener('resize',progress);

/* Finale */
let finPlayed=false,finRun=0;
function finReset(){finPlayed=false;finRun++;finale.className='';body.classList.remove('dusk');$('#finline').textContent='';$('#finline').classList.remove('on');$('#shout2').classList.remove('on');}
async function playFinale(){if(finPlayed)return;finPlayed=true;const f=++finRun,id=run,L=$('#finline'),ok=()=>f===finRun&&id===run;
  const line=async(t,ms)=>{if(!ok())return false;await say(L,t,id);await wait(ms);return ok();};
  body.classList.add('dusk');Air.density(1.25);scrollTo({top:finale.offsetTop,behavior:calm?'instant':'smooth'});finale.classList.add('glow');await wait(900);if(!ok())return;finale.classList.add('pic');await wait(1100);
  if(!await line('يا أغلى ابنة...',2100))return;
  if(!await line('أنت نور أيامي وأقرب الناس إلى قلبي.',2300))return;
  if(!await line('أحبك يا ابنتي',1900))return;
  L.classList.remove('on');await wait(600);if(!ok())return;finale.classList.add('said');$('#shout2').classList.add('on');
  await wait(500);for(let i=0;i<4;i++){if(!ok())return;const r=$('#shout2').getBoundingClientRect();Air.burst(r.left+r.width*(.15+.23*i),r.top+r.height*.6,14);await wait(260);}
  await wait(900);if(!ok())return;finale.classList.add('forever');await wait(1300);if(!ok())return;finale.classList.add('sorry-on');await wait(1300);if(!ok())return;finale.classList.add('end');}

/* Our song: plays from one audio element inside the page, so changing scenes never restarts it.
   On the public page the file comes from her own device and is remembered there; nothing is uploaded. */
const A=$('#oursong'),song={ready:!!A.getAttribute('src'),muted:false,touched:false};A.volume=.6;
function songReady(){song.ready=true;$('#vol').hidden=false;}
if(song.ready)songReady();
for(const e of['play','pause'])A.addEventListener(e,()=>$('#music').setAttribute('aria-pressed',!A.paused));
const store=(mode,fn)=>new Promise((ok,no)=>{const r=indexedDB.open('our-song',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onerror=no;r.onsuccess=()=>{const q=fn(r.result.transaction('f',mode).objectStore('f'));q.onsuccess=()=>ok(q.result);q.onerror=no;};});
if(!song.ready)store('readonly',s=>s.get('song')).then(f=>{if(f&&!song.ready){A.src=URL.createObjectURL(f);songReady();}}).catch(()=>{});
$('#songfile').onchange=e=>{const f=e.target.files[0];if(!f)return;A.src=URL.createObjectURL(f);songReady();$('#songpanel').hidden=true;A.play().catch(()=>toast('تعذر تشغيل هذا الملف، اختاري ملفا صوتيا آخر'));store('readwrite',s=>s.put(f,'song')).catch(()=>{});};
const silk=$('#silk');if(calm)silk.remove();else{const go=()=>silk.play().catch(()=>{});go();addEventListener('pointerdown',go,{once:true});document.addEventListener('visibilitychange',()=>document.hidden?silk.pause():go());}

/* Music, volume, share */

function panel(v){$('#volpanel').hidden=!v;$('#vol').setAttribute('aria-expanded',v);}
$('#music').onclick=()=>{if(!song.ready){panel(false);$('#songpanel').hidden=!$('#songpanel').hidden;return;}song.touched=true;A.paused?A.play().catch(()=>{}):A.pause();};
$('#mute').onclick=()=>{song.muted=!song.muted;A.muted=song.muted;$('#mute').setAttribute('aria-pressed',song.muted);$('#mute').textContent=song.muted?'إعادة الصوت':'كتم الصوت';};
$('#vol').onclick=()=>panel($('#volpanel').hidden);
$('#volume').oninput=e=>{if(song.muted)$('#mute').click();A.volume=e.target.value/100;};
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600);}
$$('.share').forEach(b=>b.onclick=async()=>{const url=location.origin+location.pathname;
  if(navigator.share){try{await navigator.share({title:'إلى ابنتي سلسبيل ❤️',url});return;}catch(e){if(e.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(url);toast('تم نسخ الرابط ❤️');}catch(e){prompt('انسخي هذا الرابط:',url);}});

/* Little whispers: his own words, tapped out of the flowers, hearts and picture */
const words=['ابنتي سلسبيل ❤️','أحبك يا ابنتي','يا أغلى ابنة','أحبك وأشتاق إليك','حقك علي ألف مرة','اشتقت إليك كثيرا','لأنك تسكنين قلبي','سامحيني يا حبيبتي'];let wi=0;
document.addEventListener('click',e=>{const t=e.target.closest('[data-whisper],.divider,.corner');if(!t)return;
  const r=t.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height*.3;Air.burst(x,y,14);
  t.classList.remove('boop');void t.offsetWidth;t.classList.add('boop');
  if(!t.hasAttribute('data-whisper'))return;$$('.whisper').forEach(w=>w.remove());
  const w=document.createElement('div');w.className='whisper';w.lang='ar';w.dir='rtl';w.textContent=words[wi++%words.length];body.append(w);
  const hw=w.offsetWidth/2+10;w.style.left=Math.max(hw,Math.min(innerWidth-hw,x))+'px';w.style.top=Math.max(64,y-44)+'px';setTimeout(()=>w.remove(),2700);});

/* The envelope leans gently toward the pointer */
if(!calm&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{if(stage.hidden)return;stage.style.setProperty('--ry',((e.clientX/innerWidth-.5)*16).toFixed(2)+'deg');stage.style.setProperty('--rx',((.5-e.clientY/innerHeight)*12).toFixed(2)+'deg');},{passive:true});

$('#open').onclick=open;$('#toletter').onclick=toLetter;$$('[data-again]').forEach(b=>b.onclick=again);
$('#restart').onclick=()=>{body.classList.add('turn');setTimeout(()=>{intro();body.classList.remove('turn');},calm?50:600);};
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(document.fonts)['400 20px Amiri','700 20px Ruqaa','400 20px Lalezar'].forEach(f=>document.fonts.load(f,'حبيبتي').catch(()=>{}));   // ready before the letter opens
intro();
})();
