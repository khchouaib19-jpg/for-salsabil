// Full run-through in a real headless browser.  node src/test.mjs <url> <outDir> <w> <h> <dpr> <mobile 0|1> [reduced]
import {spawn} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const [,,url,out,w,h,dpr,mob,red]=process.argv;const exe=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'fs-'));fs.mkdirSync(out,{recursive:true});const port=9300+(Math.random()*500|0);
const b=spawn(exe,['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+prof,'--no-first-run','--hide-scrollbars','--mute-audio','about:blank'],{stdio:'ignore'});
const zz=ms=>new Promise(r=>setTimeout(r,ms));let t;for(let i=0;i<60&&!t;i++){await zz(250);try{t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page');}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const cb={},errs=[],bad=[];
ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id)cb[d.id]?.(d);if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text);if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error')errs.push(JSON.stringify(d.params.args));if(d.method==='Network.responseReceived'&&d.params.response.status>=400)bad.push(d.params.response.status+' '+d.params.response.url);if(d.method==='Network.loadingFailed')bad.push(d.params.errorText);};
const S=(method,params={})=>new Promise(r=>{cb[++id]=r;ws.send(JSON.stringify({id,method,params}));});
const J=async e=>{const r=await S('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true,userGesture:true});if(r.result.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails));return r.result.result.value;};
const shot=async n=>{const r=await S('Page.captureScreenshot',{format:'jpeg',quality:80});fs.writeFileSync(path.join(out,n+'.jpg'),Buffer.from(r.result.data,'base64'));};
const until=async(e,ms=25000)=>{const s=Date.now();while(Date.now()-s<ms){if(await J(e))return true;await zz(100);}throw Error('timeout '+e);};
const click=async sel=>{const p=await J(`(()=>{const e=document.querySelector(${JSON.stringify(sel)}),r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,t=document.elementFromPoint(x,y);return{x,y,hit:!!t&&(e.contains(t))}})()`);if(!p.hit)throw Error('not clickable '+sel+JSON.stringify(p));for(const type of['mousePressed','mouseReleased'])await S('Input.dispatchMouseEvent',{type,x:p.x,y:p.y,button:'left',clickCount:1});};
const R={};try{
for(const d of['Page','Runtime','Network'])await S(d+'.enable');
await S('Emulation.setDeviceMetricsOverride',{width:+w,height:+h,deviceScaleFactor:+dpr,mobile:mob==='1'});if(mob==='1')await S('Emulation.setTouchEmulationEnabled',{enabled:true});
await S('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:red?'reduce':'no-preference'}]});
await S('Page.navigate',{url});await zz(1250);await shot('00-doors');await zz(900);await shot('00-parting');await zz(3300);await shot('01-intro');
R.noAutoplay=await J(`document.querySelector('#music').getAttribute('aria-pressed')==='false'`);
await until(`document.querySelector('#stage').dataset.phase==='envelope'`);await zz(2300);await shot('02-envelope');
await click('.pal');await zz(400);R.whisper=await J(`document.querySelector('.whisper')?.textContent`);await shot('03-whisper');
await J(`(()=>{const a=document.querySelector('audio');if(a){a.__plays=0;a.addEventListener('play',()=>a.__plays++);}})()`);await click('#open');for(const [n,ms] of[['04a',600],['04b',800],['04c',600],['04d',900],['04e',900],['04f',700]]){await zz(ms);await shot(n);}
await until(`document.querySelector('#l2').classList.contains('on')`);await zz(1000);await shot('05-lines');
await until(`document.querySelector('#toletter').classList.contains('on')`);await zz(700);await shot('06-love');
R.player=await J(`(()=>{const f=document.querySelector('#player iframe');if(!f)return null;f.__same=1;const p=document.querySelector('#song').getBoundingClientRect(),c=document.querySelector('#card').getBoundingClientRect();return{h:f.offsetHeight,gap:Math.round(p.top-c.bottom),inView:p.bottom<=innerHeight}})()`);
await click('#vol');R.volPanel=await J(`!document.querySelector('#volpanel').hidden`);await click('#mute');R.mute=await J(`document.querySelector('#mute').textContent`);await click('#mute');await click('#vol');
await click('#toletter');await until(`document.body.dataset.scene==='letter'`);await zz(2200);await shot('07-letter');
R.video=await J(`(()=>{const v=document.querySelector('#silk');return v?{t:v.currentTime,paused:v.paused,muted:v.muted}:null})()`);R.pic=await J(`document.querySelector('.fin-pic img').naturalWidth`);R.rtl=await J(`getComputedStyle(document.querySelector('.para')).direction`);R.fonts=await J(`[...document.fonts].map(f=>f.family+':'+f.status).join(' ')`);
R.paras=await J(`[...document.querySelectorAll('#letter .para')].map(p=>p.textContent)`);
const poem=fs.readFileSync(new URL('./poem.txt',import.meta.url),'utf8').trim().split(/\r?\n/);R.poemExact=JSON.stringify(R.paras)===JSON.stringify(poem);R.paras=R.paras.length;
const max=await J(`document.querySelector('#letter').offsetHeight`);let n=0;
for(let y=0;y<max-+h;y+=h*.6){await J(`scrollTo({top:${y},behavior:'instant'})`);await zz(350);if(++n%4===0){await zz(1900);await shot('08-scroll'+String(n).padStart(2,'0'));}}
await J(`document.querySelector('#letter .sheet:last-of-type .para:last-of-type').scrollIntoView({block:'end',behavior:'instant'})`);await zz(500);R.unseen=await J(`[...document.querySelectorAll('.para')].filter(p=>!p.classList.contains('seen')).length`);R.progress=await J(`document.querySelector('#progress').getAttribute('aria-valuenow')`);
R.overflowX=await J(`document.documentElement.scrollWidth-innerWidth`);
await J(`document.querySelector('.picture').scrollIntoView({block:'center',behavior:'instant'})`);await zz(1200);await shot('08z-picture');await J(`document.querySelector('.again .cta').scrollIntoView({block:'center',behavior:'instant'})`);await zz(500);await click('.again .cta');await zz(1500);R.readAgain=await J(`scrollY===0`);
await J(`scrollTo({top:1e7,behavior:'instant'})`);for(let i=1;i<=3;i++){await zz(i===1?3300:2700);await shot('09-fin'+i);}
await until(`document.querySelector('#finale').classList.contains('end')`);await zz(1600);await shot('10-final');
R.finaleH=await J(`document.querySelector('#finale').offsetHeight+' / '+innerHeight`);R.finaleOverflow=await J(`(()=>{const o=[];document.querySelectorAll('#finale .cta,#finale .sorry,#finale .ln,.fin-pic,.bigheart').forEach(e=>{const r=e.getBoundingClientRect();if(r.left<0||r.right>innerWidth)o.push(e.textContent)});return o})()`);
R.headline=await J(`(()=>{const r=document.querySelector('#shout2').getBoundingClientRect();return [r.top|0,r.bottom|0]})()`);R.restartVisible=await J(`document.querySelector('.fin-actions').getBoundingClientRect().bottom<=innerHeight`);await click('.bigheart');await zz(300);await shot('11-heart');
await J(`document.querySelector('#restart').scrollIntoView({block:'center',behavior:'instant'})`);await click('#restart');await until(`document.querySelector('#stage').dataset.phase==='envelope'`);await zz(2300);await click('#open');await until(`document.querySelector('#toletter').classList.contains('on')`);R.reopened=true;R.audio=await J(`(()=>{const a=document.querySelector('audio');return a?{t:a.currentTime,playing:!a.paused,seconds:a.duration,starts:a.__plays,loop:a.loop,button:document.querySelector('#music').getAttribute('aria-pressed')}:null})()`);R.samePlayer=await J(`document.querySelector('#player iframe')?.__same===1&&document.querySelectorAll('iframe').length===1`);R.rabbit=await J(`/loulou|bunny|rabbit/i.test(document.documentElement.outerHTML)`);
}catch(e){R.FAIL=e.message;await shot('99-fail');}
R.errors=errs;R.badRequests=bad;console.log(JSON.stringify(R,null,1));await S('Browser.close').catch(()=>{});setTimeout(()=>{b.kill();try{fs.rmSync(prof,{recursive:true,force:true});}catch{}process.exit(R.FAIL?1:0);},800);
