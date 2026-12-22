/* "For Salsabil": a small original piano piece, played live by the browser (no audio files, no licences). */
(() => {
let ctx,master,wet,wave,timer,next=0,step=0,on=false,vol=.6;
const f=m=>440*2**((m-69)/12);
// eight bars in D major: left-hand pattern (8 eighths) and a slow melody [eighth, midi, length]
const L=[[38,45,50,54,57,54,50,45],[35,42,47,50,54,50,47,42],[43,50,55,59,62,59,55,50],[45,52,57,61,64,61,57,52],[42,50,54,57,62,57,54,50],[43,50,55,59,62,59,55,50],[40,47,52,55,59,55,52,47],[45,52,55,61,64,61,55,52]];
const M=[[[0,78,3],[3,76,1],[4,74,4]],[[0,73,2],[2,74,2],[4,66,4]],[[0,71,3],[3,74,1],[4,79,4]],[[0,76,6],[6,73,2]],[[0,74,2],[2,78,2],[4,81,4]],[[0,79,3],[3,78,1],[4,74,4]],[[0,76,2],[2,74,2],[4,71,4]],[[0,73,4],[4,69,4]]];
const E=.44;
function init(){ctx=new(window.AudioContext||window.webkitAudioContext)();
  wave=ctx.createPeriodicWave(new Float32Array(7),new Float32Array([0,1,.42,.2,.11,.05,.03]));
  master=ctx.createGain();master.gain.value=0;const comp=ctx.createDynamicsCompressor();master.connect(comp).connect(ctx.destination);
  const n=ctx.sampleRate*2.6|0,b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3;}
  const conv=ctx.createConvolver();conv.buffer=b;wet=ctx.createGain();wet.gain.value=.5;wet.connect(conv).connect(master);}
function note(m,t,g,len,out){const o=ctx.createOscillator(),a=ctx.createGain(),lp=ctx.createBiquadFilter();o.setPeriodicWave(wave);o.frequency.value=f(m);
  lp.type='lowpass';lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(700,t+1.4);
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.008);a.gain.exponentialRampToValueAtTime(.0004,t+len);
  o.connect(lp).connect(a);a.connect(out||master);if(!out)a.connect(wet);o.start(t);o.stop(t+len+.05);}
function tick(){while(next<ctx.currentTime+.6){const bar=(step>>3)%8,e=step%8,round=(step>>6)%2;
  note(L[bar][e],next+Math.random()*.012,e?.07:.12,2.6);
  M[bar].forEach(([s,m,l])=>{if(s===e){note(m,next+.01,.17,l*E+1.8);if(round)note(m-12,next+.02,.05,l*E+1.4);}});
  step++;next+=E;}}
function ramp(v,s=.8){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(v,ctx.currentTime,s/3);}
window.Sound={get on(){return on;},
  start(){try{if(!ctx)init();ctx.resume();if(!timer){next=ctx.currentTime+.15;timer=setInterval(tick,150);}on=true;ramp(vol,2);}catch(e){on=false;}return on;},
  stop(){on=false;if(ctx){ramp(0,.6);clearInterval(timer);timer=0;}},
  volume(v){vol=v;if(on)ramp(v,.2);},
  chime(notes=[86,90,93]){if(on)notes.forEach((m,i)=>note(m,ctx.currentTime+i*.09,.06,1.2));}};
document.addEventListener('visibilitychange',()=>{if(!ctx||!on)return;if(document.hidden)ctx.suspend();else ctx.resume();});
})();
