// Copy the whole letter, share the link.
import {toast} from './toast.js';
const $=s=>document.querySelector(s),txt=e=>e.textContent.replace(/\s+/g,' ').trim();
export function letterText(){
  const out=[[...$('#headline').children].map(txt).join('\n')];
  document.querySelectorAll('#letter .sheet').forEach(s=>{out.push('❀ '+txt(s.querySelector('h2')));s.querySelectorAll('.prose,.bayt').forEach(p=>out.push(p.matches('.bayt')?[...p.children].map(txt).join('\n'):txt(p)));});
  out.push(txt($('.last')),txt($('.dedication')));return out.join('\n\n');
}
async function copy(s){
  try{await navigator.clipboard.writeText(s);return true;}catch{
    const t=Object.assign(document.createElement('textarea'),{value:s,readOnly:true});t.style.cssText='position:fixed;top:0;opacity:0';document.body.append(t);t.select();t.setSelectionRange(0,s.length);
    let ok=false;try{ok=document.execCommand('copy');}catch{}t.remove();return ok;}
}
export function startActions(){
  $('#copy').addEventListener('click',async()=>toast(await copy(letterText())?'نُسخت الرسالة كاملة':'تعذّر النسخ. ظلّلي النص وانسخيه يدوياً.'));
  $('#share').addEventListener('click',async()=>{
    const url=location.origin+location.pathname;
    if(navigator.share){try{return await navigator.share({title:document.title,url});}catch(e){if(e.name==='AbortError')return;}}
    toast(await copy(url)?'نُسخ الرابط':'الرابط: '+url);});
}
