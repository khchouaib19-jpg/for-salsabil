// Slow hearts and petals on one canvas. Few sprites, capped pixel ratio and 30fps, asleep in hidden tabs.
const cv=document.getElementById('petals'),cx=cv.getContext('2d'),COL=['#ee86a6','#f7b3c5','#fff3ee','#cdb4e8'];
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let W,H,D,bits=[],on=false,last=0,limit=16;
const sprite=(c,heart)=>{const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d');g.translate(32,32);g.fillStyle=c;g.shadowColor='#8d355355';g.shadowBlur=5;g.shadowOffsetY=2;
  g.fill(new Path2D(heart?'M0 22C-34-2-26-24-12-24C-4-24 0-18 0-12C0-18 4-24 12-24C26-24 34-2 0 22Z':'M0 24C-20 12-20-12-3-24Q0-18 3-24C20-12 20 12 0 24Z'));return s;};
const art=COL.flatMap(c=>[sprite(c,true),sprite(c,false),sprite(c,false)]);
const size=()=>{D=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;};
const drop=top=>({x:Math.random()*W,y:top?-30:Math.random()*H,vx:0,vy:14+Math.random()*20,s:9+Math.random()*15,r:Math.random()*6,w:Math.random()*6,k:Math.random()*art.length|0});
function frame(t){
  if(!on)return;requestAnimationFrame(frame);if(t-last<30)return;const d=Math.min((t-last)/1000,.06);last=t;
  cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);
  bits=bits.filter(b=>{
    b.w+=d;if(b.burst){b.vy+=150*d;b.vx*=1-d;if(b.vy>55){b.vy=55;}}
    b.x+=(b.vx+Math.sin(b.w)*13)*d;b.y+=b.vy*d;b.r+=d*.6;
    if(b.y>H+30){if(b.burst||bits.length>limit)return false;Object.assign(b,drop(true));}
    const f=.55+.45*Math.abs(Math.cos(b.w*.9));cx.setTransform(D*Math.cos(b.r)*f,D*Math.sin(b.r)*f,-D*Math.sin(b.r),D*Math.cos(b.r),b.x*D,b.y*D);
    cx.globalAlpha=.9;cx.drawImage(art[b.k],-b.s,-b.s,b.s*2,b.s*2);return true;});
}
const wake=()=>{const go=!document.hidden&&!calm.matches;if(go&&!on){on=true;last=performance.now();requestAnimationFrame(frame);}else if(!go){on=false;cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);}};
export function startPetals(){size();bits=Array.from({length:limit},()=>drop(false));addEventListener('resize',size);document.addEventListener('visibilitychange',wake);calm.addEventListener('change',wake);wake();}
export function setPetals(n){limit=n;while(bits.filter(b=>!b.burst).length<n)bits.push(drop(true));}
export function burst(n=46){if(calm.matches)return;for(let i=0;i<n;i++){const a=-Math.PI*(.12+Math.random()*.76),v=120+Math.random()*260;bits.push({...drop(true),burst:true,x:W/2+(Math.random()-.5)*90,y:H*.55,vx:Math.cos(a)*v,vy:Math.sin(a)*v});}}
