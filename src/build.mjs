// Builds docs/index.html from src/template.html + src/poem.txt.  Run: node src/build.mjs
import fs from 'node:fs';
const here=f=>new URL(f,import.meta.url);
const P=fs.readFileSync(here('./poem.txt'),'utf8').trim().split(/\r?\n/);
const sheets=[[1,4],[5,7],[8,11],[12,15],[16,22]];          // paragraph ranges, one paper sheet each
const large=new Set([1,8,18,20,22]);                         // short, emotional lines set bigger
const heartAfter=new Set([2,6,9,13,17,20]);                  // small heart divider after these
const glow={                                                 // phrases that get the soft highlight
  6:'فلا تظني أن قلبي لم يشتق إليك', 7:'أن تكون خطوة نحو أيام أجمل لنا', 10:'لأنك تسكنين قلبي',
  13:'وألا تجعلي تأخري دليلا على قلة محبتي لك', 14:'أريدك أن تكوني ملجئي حين تضيق بي الدنيا',
  17:'أريد فقط ألا نخسر بعضنا', 21:'ثم نعود إلى بعضنا بقلوب أكثر رحمة وحنانا'};
const para=i=>{
  let t=P[i];
  if(glow[i]){ if(!t.includes(glow[i])) throw Error('glow phrase missing in '+i); t=t.replace(glow[i],`<mark>${glow[i]}</mark>`); }
  return `<p class="para${large.has(i)?' big':''}">${t}</p>`+(heartAfter.has(i)?'\n<span class="divider" data-art="heart" aria-hidden="true"></span>':'');
};
const html=sheets.map(([a,b],s)=>{
  let body=''; for(let i=a;i<=b;i++) body+=para(i)+'\n';
  return `<section class="sheet"><div class="paper"></div>
<i class="corner tl" data-art="bow" aria-hidden="true"></i><i class="corner tr" data-art="bow" aria-hidden="true"></i>
${s===0?`<h1 class="letter-title para" id="letter-title" tabindex="-1">${P[0]}</h1>`:''}
${body}</section>`;}).join('\n');
fs.writeFileSync(here('../docs/index.html'),fs.readFileSync(here('./template.html'),'utf8').replace('<!--LETTER-->',()=>html));
console.log('built');
