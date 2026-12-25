// letter.txt + template.html -> docs/letter/index.html.   node src/letter/build.mjs
import fs from 'node:fs';
const at=f=>new URL(f,import.meta.url),esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const FLOWER='<svg class="sprig" viewBox="0 0 120 120" aria-hidden="true"><path class="st" pathLength="1" d="M60 118C56 96 64 76 60 52"/><path class="lf" d="M60 108C34 104 24 82 26 64C44 72 58 86 60 108Z"/><path class="lf" d="M60 112C84 106 96 88 94 70C78 78 64 92 60 112Z"/><g class="bl"><path class="b2" d="M46 18C52 4 68 4 74 18L68 46H52Z"/><path class="b1" d="M60 58C32 58 30 28 38 8C52 14 62 30 60 58Z"/><path class="b1" d="M60 58C88 58 90 28 82 8C68 14 58 30 60 58Z"/></g></svg>';
const tint=['cream','cream','lilac','blush','cream','blush'];
const parts=fs.readFileSync(at('letter.txt'),'utf8').split(/^# /m).slice(1).map(s=>{
  const [head,...body]=s.split('\n'),[kind,title]=head.split(/: (.*)/s);return{kind,title,blocks:body.join('\n').trim().split(/\n\s*\n/)};});
const html=parts.map(({kind,title,blocks},i)=>{
  const poem=kind==='قصيدة';
  const body=poem?`<div class="poem">\n${blocks.map(b=>{const l=b.split('\n');if(l.length!==2)throw Error('bayt: '+b);return `<p class="bayt rv"><span>${esc(l[0])}</span> <span>${esc(l[1])}</span></p>`;}).join('\n')}\n</div>`
    :blocks.map((b,j)=>`<p class="prose rv${i===0&&j===0?' call':''}">${esc(b)}</p>`).join('\n');
  return `<section class="sheet ${tint[i]}"><div class="paper">\n<h2 class="rv">${esc(title)}</h2>\n${body}\n</div></section>`;
}).join(`\n<div class="between rv">${FLOWER}</div>\n`);
const words=[['إلى','ابنتي','سلسبيل،'],'هذه الكلمات كُتبت من قلبٍ يريد أن يُفهم، لا أن ينتصر...'.split(' ')];let n=0;
const head=words.map((w,i)=>`<span class="${i?'line':'name'}">${w.map(x=>`<i style="--n:${n++}">${x}</i>`).join(' ')}</span>`).join(' ');
const out=fs.readFileSync(at('template.html'),'utf8').replace('<!--HEADLINE-->',()=>head).replace('<!--LETTER-->',()=>html);
fs.writeFileSync(at('../../docs/letter/index.html'),out);console.log('built',parts.length,'parts,',parts.filter(p=>p.kind==='قصيدة').reduce((a,p)=>a+p.blocks.length,0),'verses');
