/* Floating hearts, petals and sparkles on one canvas, plus tap bursts. */
(() => {
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const c=document.getElementById('air'),x=c.getContext('2d');
let W,H,D,items=[],bits=[],density=1,last=0,raf=0;
const sprite=(size,draw)=>{const s=document.createElement('canvas');s.width=s.height=size;const g=s.getContext('2d');g.translate(size/2,size/2);draw(g,size);return s;};
const H2=new Path2D(Art.HEART);
const heartS=f=>sprite(72,g=>{g.scale(.66,.66);g.translate(-50,-45);g.fillStyle=f;g.fill(H2);});
const petalS=f=>sprite(64,g=>{g.fillStyle=f;g.beginPath();g.moveTo(0,-26);g.bezierCurveTo(24,-14,18,20,0,26);g.bezierCurveTo(-18,20,-24,-14,0,-26);g.fill();});
const starS=sprite(64,g=>{g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const r=i%2?5:29,a=i*Math.PI/4;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.fill();});
const hearts=['#ff8fae','#ffb3c8','#e5597f','#fff3f0'].map(heartS),petals=['#ffc0d3','#ffe3ea'].map(petalS);
const R=(a,b)=>a+Math.random()*(b-a);
function make(init){const k=Math.random(),t=k<.42?'h':k<.62?'p':'s';
  return{t,img:t==='h'?hearts[R(0,4)|0]:t==='p'?petals[R(0,2)|0]:starS,x:R(0,W),y:t==='s'?R(0,H):init?R(0,H):t==='h'?H+30:-30,s:t==='s'?R(5,15):R(10,26),v:t==='h'?-R(14,34):t==='p'?R(14,28):0,a:R(.35,.85),w:R(0,6.3),r:R(-.4,.4),life:t==='s'?R(2,5):1e9,age:init?R(0,2):0};}
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;const n=count();while(items.length<n)items.push(make(true));items.length=n;}
const count=()=>Math.round(Math.min(46,Math.max(20,W/18))*density);
function put(i,x0,y0,s,a,r){x.globalAlpha=a;x.setTransform(D*Math.cos(r),D*Math.sin(r),-D*Math.sin(r),D*Math.cos(r),x0*D,y0*D);x.drawImage(i,-s/2,-s/2,s,s);}
function frame(t){raf=0;const dt=Math.min(.05,(t-last)/1000||0);last=t;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);
  if(!calm)items.forEach((p,i)=>{p.age+=dt;p.y+=p.v*dt;p.w+=dt;
    const dead=p.age>p.life||p.y<-40||p.y>H+40; if(dead){items[i]=make(false);return;}
    if(p.t==='s'){const k=Math.sin(p.age/p.life*Math.PI);put(p.img,p.x,p.y,p.s*(.5+k*.6),k*.95,0);}
    else put(p.img,p.x+Math.sin(p.w)*16,p.y,p.s,p.a,p.r+Math.sin(p.w*.8)*.5);});
  bits=bits.filter(b=>(b.age+=dt)<b.life);
  bits.forEach(b=>{b.vy+=260*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;put(b.img,b.x,b.y,b.s,1-b.age/b.life,b.r+b.age*b.sp);});
  if(!calm||bits.length)go();}
function go(){if(!raf&&!document.hidden)raf=requestAnimationFrame(frame);}
window.Air={calm,burst(px,py,n=16){if(calm)n=5;for(let i=0;i<n;i++){const a=R(0,6.28),v=R(60,250);bits.push({img:i%4?hearts[R(0,4)|0]:starS,x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,s:R(9,24),r:R(-1,1),sp:R(-3,3),age:0,life:R(.8,1.6)});}go();},
  density(d){density=d;size();go();}};
addEventListener('resize',size);document.addEventListener('visibilitychange',()=>{last=performance.now();go();});
size();go();
})();
