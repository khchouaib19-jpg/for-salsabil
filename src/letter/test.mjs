// Clicks everything at one screen size.  node src/letter/test.mjs URL width height [reduce]
import {createRequire} from 'node:module';import assert from 'node:assert/strict';const {chromium}=createRequire(import.meta.url)('playwright');
const [,,url,w,h,reduce,shot]=process.argv,b=await chromium.launch({args:['--autoplay-policy=user-gesture-required']});
const c=await b.newContext({viewport:{width:+w,height:+h},isMobile:+w<900,hasTouch:true,deviceScaleFactor:2,reducedMotion:reduce==='reduce'?'reduce':'no-preference',permissions:['clipboard-read','clipboard-write']}),p=await c.newPage(),bad=[];
p.on('pageerror',e=>bad.push(e.message));p.on('response',r=>r.status()>=400&&bad.push(r.url()));let bytes=0,audio=false;p.on('request',r=>{audio||=r.url().endsWith('.m4a');});p.on('response',async r=>{bytes+=+(r.headers()['content-length']||0);});
const phase=x=>p.waitForSelector(`#stage[data-phase=${x}]`,{state:'attached',timeout:15000}),inView=s=>p.$eval(s,e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.left>=0&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1;});
await p.goto(url);await phase('invite');await p.waitForTimeout(1200);const first=bytes;assert(!audio,'audio not fetched early');
for(const s of ['#open','.whisper','.env'])assert(await inView(s),s+' fits');if(shot)await p.screenshot({path:shot+'-a.png'});
await p.tap('#open');await phase('read');await p.waitForTimeout(300);for(const s of ['#headline','.friend','.down'])assert(await inView(s),s+' fits');if(shot)await p.screenshot({path:shot+'-b.png'});
await p.tap('.down');await p.waitForTimeout(1200);assert(await p.evaluate(()=>scrollY>innerHeight*.7),'down link scrolls');
await p.tap('#music');await p.waitForTimeout(900);assert(await p.$eval('#lullaby',a=>!a.paused&&a.currentTime>0),'music plays');
await p.tap('#music');await p.waitForTimeout(1500);assert(await p.$eval('#lullaby',a=>a.paused),'music stops');
await p.$eval('#copy',e=>e.scrollIntoView({block:'center',behavior:'instant'}));await p.waitForTimeout(500);await p.tap('#copy');await p.waitForTimeout(300);
const t=await p.evaluate(()=>navigator.clipboard.readText());for(const s of ['إلى ابنتي سلسبيل','أيا من سكنتِ القلبَ','لا تحِدْ','كيفاش نتجاوزو','بينهما الودّ'])assert(t.includes(s),'copy has '+s);
await p.evaluate(()=>{window.S=null;Object.defineProperty(navigator,'share',{value:async d=>{window.S=d;},configurable:true});});await p.tap('#share');assert.equal(await p.evaluate(()=>S.url),url);
await p.evaluate(()=>Object.defineProperty(navigator,'share',{value:undefined,configurable:true}));await p.tap('#share');await p.waitForTimeout(200);assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),url);
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);assert.equal(await p.evaluate(()=>document.fonts.check('20px Amiri','س')&&document.fonts.check('700 20px Ruqaa','س')),true);
if(shot){await p.waitForTimeout(2000);await p.screenshot({path:shot+'-c.png'});}
await p.tap('#finale [data-replay]');await phase('invite');assert.equal(await p.evaluate(()=>scrollY),0);await p.waitForTimeout(900);await p.tap('#open');await phase('read');
assert.deepEqual(bad,[]);console.log('PASS',w+'x'+h,reduce||'','first load',Math.round(first/1024)+'KB','copied',t.length,'chars');await b.close();
