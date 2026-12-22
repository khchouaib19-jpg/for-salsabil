(() => {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=Air.calm,body=document.body,stage=$('#stage'),letter=$('#letter'),finale=$('#finale'),env=$('#env'),card=$('#card'),hello=$('#hello');
Art.fill();
let run=0;                                             // each replay gets a new id, so old timers stop
const wait=ms=>new Promise(r=>setTimeout(r,calm?Math.min(ms,ms*.45):ms));
const phase=p=>stage.dataset.phase=p;

/* Puffy headline: one span per letter, words kept whole */
function shout(el){const lines=['I LOVE','YOU','SALSABIL'];let i=0;
  el.innerHTML=lines.map(l=>`<span class="ln" aria-hidden="true">${l.split(' ').map(w=>`<span class="wd">${[...w].map(c=>`<b style="--i:${i++}">${c}</b>`).join('')}</span>`).join(' ')}</span>`).join('')+`<b class="em" style="--i:${i}" aria-hidden="true">${Art.art.heart}</b>`;}
shout($('#shout1'));shout($('#shout2'));

async function say(el,text,id){el.classList.remove('on');await wait(el.textContent?600:60);if(id!==run)return false;let k=0;el.setAttribute('aria-label',text);el.innerHTML=text.split(' ').map(w=>`<span class="w" aria-hidden="true">${[...w].map(c=>c==='\uFE0F'?'':`<i style="--k:${k++}">${c==='❤'?'❤️':c}</i>`).join('')}</span>`).join(' ');void el.offsetWidth;el.classList.add('on');return true;}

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
  phase('intro');await wait(1700);if(!await say(hello,'Something special is waiting for you...',id))return;
  await wait(3000);if(!await say(hello,'Just for you, Salsabil ❤️',id))return;
  await wait(2300);if(id!==run)return;phase('envelope');}

/* Scene 2 and 3 */
async function open(){const id=run;$('#open').disabled=true;if(!song.frame)startSong();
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
  if(!await line('MY DEAREST SALSABIL...',2100))return;
  if(!await line('YOU ARE MY FAVORITE PERSON.',2300))return;
  if(!await line('I LOVE YOU',1900))return;
  L.classList.remove('on');await wait(600);if(!ok())return;finale.classList.add('said');$('#shout2').classList.add('on');
  await wait(500);for(let i=0;i<4;i++){if(!ok())return;const r=$('#shout2').getBoundingClientRect();Air.burst(r.left+r.width*(.15+.23*i),r.top+r.height*.6,14);await wait(260);}
  await wait(900);if(!ok())return;finale.classList.add('forever');await wait(1300);if(!ok())return;finale.classList.add('sorry-on');await wait(1300);if(!ok())return;finale.classList.add('end');}

/* Our song: the artist's own YouTube upload in one player that stays alive through every scene */
const SONG='ARh_bhCqiiM',YT='https://www.youtube-nocookie.com',song={frame:null,playing:false,muted:false};
const tell=(func,...args)=>song.frame?.contentWindow?.postMessage(JSON.stringify({event:'command',func,args}),YT);
function startSong(){const f=song.frame=document.createElement('iframe');f.title='Our little love song';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
  f.src=`${YT}/embed/${SONG}?autoplay=1&playsinline=1&rel=0&loop=1&playlist=${SONG}&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
  let n=0;const hi=setInterval(()=>{f.contentWindow?.postMessage(JSON.stringify({event:'listening',id:1}),YT);if(++n>20||song.ready)clearInterval(hi);},400);
  $('#player').append(f);$('#song').hidden=false;$('#vol').hidden=false;body.classList.add('has-song');}
addEventListener('message',e=>{if(e.origin!==YT||e.source!==song.frame?.contentWindow)return;let d;try{d=JSON.parse(e.data);}catch(_){return;}
  if(!song.ready){song.ready=true;tell('setVolume',+$('#volume').value);}
  const st=d.event==='onStateChange'?d.info:d.info?.playerState;if(typeof st==='number'){song.playing=st===1||st===3;$('#music').setAttribute('aria-pressed',song.playing);}});
const silk=$('#silk');if(calm)silk.remove();else{const go=()=>silk.play().catch(()=>{});go();addEventListener('pointerdown',go,{once:true});document.addEventListener('visibilitychange',()=>document.hidden?silk.pause():go());}

/* Music, volume, share */

function panel(v){$('#volpanel').hidden=!v;$('#vol').setAttribute('aria-expanded',v);}
$('#music').onclick=()=>song.frame?tell(song.playing?'pauseVideo':'playVideo'):startSong();
$('#mute').onclick=()=>{song.muted=!song.muted;tell(song.muted?'mute':'unMute');$('#mute').setAttribute('aria-pressed',song.muted);$('#mute').textContent=song.muted?'Unmute':'Mute';};
$('#vol').onclick=()=>panel($('#volpanel').hidden);
$('#volume').oninput=e=>{if(song.muted)$('#mute').click();tell('setVolume',+e.target.value);};
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600);}
$$('.share').forEach(b=>b.onclick=async()=>{const url=location.origin+location.pathname;
  if(navigator.share){try{await navigator.share({title:'For Salsabil ❤️',url});return;}catch(e){if(e.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(url);toast('Link copied ❤️');}catch(e){prompt('Copy this link:',url);}});

/* Little whispers: his own words, tapped out of the flowers, hearts and picture */
const words=['أحبك وأشتاق إليك','أريدك أنت','حقك علي ألف مرة','اشتقت إليك كثيرا','لأنك تسكنين قلبي','سامحيني يا حبيبتي'];let wi=0;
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
if(document.fonts)['400 20px Amiri','700 20px Ruqaa'].forEach(f=>document.fonts.load(f,'حبيبتي').catch(()=>{}));   // ready before the letter opens
intro();
})();
