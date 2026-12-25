// The three opening scenes, and replaying them.
import {burst,setPetals} from './petals.js';
const stage=document.getElementById('stage'),root=document.documentElement,open=document.getElementById('open'),headline=document.getElementById('headline');
const calm=matchMedia('(prefers-reduced-motion:reduce)');let timers=[];
const later=(ms,f)=>timers.push(setTimeout(f,ms)),phase=p=>{stage.dataset.phase=p;};
function begin(){
  timers.forEach(clearTimeout);timers=[];scrollTo({top:0,behavior:'instant'});root.classList.add('locked');setPetals(16);phase('idle');
  later(calm.matches?0:2100,()=>phase('invite'));
}
function unseal(){
  if(stage.dataset.phase!=='invite')return;
  if(calm.matches)return finish();
  phase('opening');later(2700,()=>burst(26));later(3900,()=>burst(40));
  later(8900,()=>finish());
}
function finish(){phase('read');root.classList.remove('locked');setPetals(8);headline.focus({preventScroll:true});}
export function startScene(){
  open.addEventListener('click',unseal);document.querySelector('.env').addEventListener('click',unseal);
  document.querySelectorAll('[data-replay]').forEach(b=>b.addEventListener('click',begin));
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  begin();
}
