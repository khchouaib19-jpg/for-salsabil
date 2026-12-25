// Optional music: nothing is downloaded or played until she asks for it.
import {toast} from './toast.js';
const a=document.getElementById('lullaby'),b=document.getElementById('music');let ramp,resume=false;
const show=on=>{b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'إيقاف الموسيقى':'تشغيل الموسيقى');};
const fade=(to,done)=>{clearInterval(ramp);ramp=setInterval(()=>{const n=a.volume+Math.sign(to-a.volume)*.04;if(Math.abs(to-n)<.05){a.volume=to;clearInterval(ramp);done&&done();}else a.volume=Math.min(1,Math.max(0,n));},50);};
export function startMusic(){
  b.addEventListener('click',async()=>{
    if(b.getAttribute('aria-pressed')==='true'){show(false);return fade(0,()=>a.pause());}
    show(true);try{if(a.paused)a.volume=0;await a.play();fade(.6);}catch{show(false);toast('تعذّر تشغيل الموسيقى. حاولي مرة أخرى.');}
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden){resume=!a.paused;a.pause();}else if(resume)a.play().catch(()=>show(false));});
}
